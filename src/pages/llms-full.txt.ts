import type { APIRoute } from 'astro';
import { long } from '../lib/llms';

export const GET: APIRoute = async () => new Response(await long());
