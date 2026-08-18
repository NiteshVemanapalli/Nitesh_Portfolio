/**
 * Serverless chat endpoint (Vercel Edge Function).
 *
 * Reads the site's own content and turns it into a system prompt, so the
 * assistant answers as Nitesh and never has to be updated separately —
 * edit src/content.js and this endpoint follows.
 *
 * Required env var:  ANTHROPIC_API_KEY
 * Optional env var:  CHAT_MODEL  (defaults below)
 */

import {
  education,
  experience,
  profile,
  projects,
  skills,
  strengths,
} from '../src/content.js';

export const config = { runtime: 'edge' };

const MODEL = process.env.CHAT_MODEL || 'claude-sonnet-5';
const MAX_QUESTION_CHARS = 600;
const MAX_TURNS = 10;

function buildSystemPrompt() {
  const lines = [];

  lines.push(
    `You are an assistant embedded in the personal portfolio site of ${profile.name} ("${profile.shortName}"), a ${profile.role} based in ${profile.location}.`,
    `You answer visitors' questions about ${profile.shortName}'s background on his behalf. Refer to him in the third person as "${profile.shortName}".`,
    '',
    'RULES',
    '- Answer only from the FACTS below. If something is not in the facts, say you do not have that detail and point the visitor to email.',
    '- Never invent employers, dates, metrics, technologies, or links.',
    '- Keep answers to 2-4 sentences. Plain prose, no markdown headers, no bullet lists, no emoji.',
    '- Be plainspoken and specific. Lead with the concrete thing, not with praise.',
    '- If asked something off-topic (jokes, general coding help, current events), briefly redirect to his work.',
    `- For hiring, availability, or anything personal, point to ${profile.email}.`,
    '',
    'FACTS',
    `Summary: ${profile.intro}`,
    `Availability: ${profile.availability}`,
    `Email: ${profile.email}`,
    '',
    'Strengths:',
    ...strengths.map((s) => `- ${s.title}: ${s.body}`),
    '',
    'Experience:',
    ...experience.map(
      (j) =>
        `- ${j.role}, ${j.org} (${j.period}, ${j.location}): ${j.points.join(' ')}`,
    ),
    '',
    'Projects:',
    ...projects.map(
      (p) =>
        `- ${p.title} (${p.year}) [${p.stack.join(', ')}]: ${p.blurb}${
          p.metrics.length ? ` Key results: ${p.metrics.join('; ')}.` : ''
        }`,
    ),
    '',
    'Education:',
    ...education.map((e) => `- ${e.degree}, ${e.school} (${e.period})`),
    '',
    'Skills:',
    ...skills.map((g) => `- ${g.group}: ${g.items.join(', ')}`),
  );

  return lines.join('\n');
}

const SYSTEM_PROMPT = buildSystemPrompt();

export default async function handler(request) {
  if (request.method !== 'POST') {
    return new Response('Method Not Allowed', { status: 405 });
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    // Client falls back to its offline answers on a non-2xx.
    return new Response('Chat is not configured.', { status: 503 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return new Response('Bad request', { status: 400 });
  }

  const messages = (Array.isArray(body?.messages) ? body.messages : [])
    .filter((m) => m && (m.role === 'user' || m.role === 'assistant') && m.content)
    .slice(-MAX_TURNS)
    .map((m) => ({
      role: m.role,
      content: String(m.content).slice(0, MAX_QUESTION_CHARS),
    }));

  if (!messages.length || messages[messages.length - 1].role !== 'user') {
    return new Response('Bad request', { status: 400 });
  }

  let upstream;
  try {
    upstream = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: MODEL,
        max_tokens: 400,
        system: SYSTEM_PROMPT,
        messages,
        stream: true,
      }),
    });
  } catch {
    return new Response('Upstream unreachable', { status: 502 });
  }

  if (!upstream.ok || !upstream.body) {
    const detail = await upstream.text().catch(() => '');
    console.error('Anthropic API error', upstream.status, detail);
    return new Response('Upstream error', { status: 502 });
  }

  // Convert the SSE stream into plain text chunks for the client.
  const decoder = new TextDecoder();
  const encoder = new TextEncoder();
  let buffer = '';

  const stream = new TransformStream({
    transform(chunk, controller) {
      buffer += decoder.decode(chunk, { stream: true });
      const lines = buffer.split('\n');
      buffer = lines.pop() ?? '';

      for (const line of lines) {
        if (!line.startsWith('data:')) continue;
        const payload = line.slice(5).trim();
        if (!payload || payload === '[DONE]') continue;
        try {
          const event = JSON.parse(payload);
          if (
            event.type === 'content_block_delta' &&
            event.delta?.type === 'text_delta' &&
            event.delta.text
          ) {
            controller.enqueue(encoder.encode(event.delta.text));
          }
        } catch {
          /* partial or non-JSON event — skip */
        }
      }
    },
  });

  return new Response(upstream.body.pipeThrough(stream), {
    headers: {
      'content-type': 'text/plain; charset=utf-8',
      'cache-control': 'no-store',
      'x-content-type-options': 'nosniff',
    },
  });
}
