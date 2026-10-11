import { createProjectsService } from '../lib/projects.js';
import { json } from '../lib/http.js';

const getProjects = createProjectsService();
export default async function handler(req, res) {
  if (req.method !== 'GET' && req.method !== 'HEAD') return json(res, 405, { error: 'Method not allowed.' }, { Allow: 'GET, HEAD' });
  json(res, 200, await getProjects(), { 'Cache-Control': 'public, max-age=60, s-maxage=900, stale-while-revalidate=3600' });
}
