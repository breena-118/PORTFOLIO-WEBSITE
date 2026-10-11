import { publicProfile } from '../lib/profile.js';
import { json } from '../lib/http.js';

export default function handler(req, res) {
  if (req.method !== 'GET' && req.method !== 'HEAD') return json(res, 405, { error: 'Method not allowed.' }, { Allow: 'GET, HEAD' });
  json(res, 200, publicProfile());
}
