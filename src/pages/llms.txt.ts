import type { APIRoute } from 'astro';
import { short } from '../lib/llms';

export const GET: APIRoute = async () => new Response(await short());
