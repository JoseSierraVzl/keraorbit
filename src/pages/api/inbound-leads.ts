import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import {
  handleInboundLeadsGet,
  handleInboundLeadsPost,
} from '../../lib/inbound-leads-handler';

export const prerender = false;

export const GET: APIRoute = async ({ request }) => {
  return handleInboundLeadsGet(request, env);
};

export const POST: APIRoute = async ({ request }) => {
  return handleInboundLeadsPost(request, env);
};
