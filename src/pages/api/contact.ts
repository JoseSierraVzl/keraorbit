import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { handleContactPost } from '../../lib/contact-handler';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  return handleContactPost(request, env);
};
