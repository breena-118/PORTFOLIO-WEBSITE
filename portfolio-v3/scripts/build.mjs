import { mkdir, cp, rm, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { resolve, dirname } from 'node:path';
import { allProjects } from '../content/portfolio.js';
import { document } from '../components/layout.js';
import { hero, aboutSection, skillsSection, journeySection, beyondSection, contactSection, aboutPage } from '../components/sections.js';
import { workSection, workPage, projectPage } from '../components/projects.js';
import { e } from '../components/shared.js';
const root = resolve(import.meta.dirname, '..');
function siteOrigin() {
  const value = process.env.SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? 'https://' + process.env.VERCEL_PROJECT_PRODUCTION_URL : process.env.VERCEL_URL ? 'https://' + process.env.VERCEL_URL : '');
  if (!value) return '';
  const url = new URL(value);
  if (!['http:', 'https:'].includes(url.protocol)) throw new Error('SITE_URL must use http or https.');
  return url.origin;
}
export async function build() {
  const output = resolve(root, 'dist');
  const origin = siteOrigin();
  await rm(output, { recursive: true, force: true });
  await mkdir(output, { recursive: true });
  await cp(resolve(root, 'public'), output, { recursive: true });
  const pages = [
    ['index.html', 'home', 'Code, creativity & a curious mind', hero()+aboutSection()+skillsSection()+workSection()+journeySection()+beyondSection()+contactSection(), '/'],
    ['about.html', 'about', 'The person behind the work', aboutPage(), '/about'],
    ['projects.html', 'projects', 'Projects & explorations', workPage()+contactSection(), '/projects'],
    ['contact.html', 'contact', 'Say hello', contactSection(true), '/contact'],
    ['404.html', '404', 'Page not found', '<section class="page-hero container error-page"><p class="eyebrow">404 / A LITTLE DETOUR</p><h1>Let’s find our<br><em>way back.</em></h1><p>This page isn’t here. There’s plenty to explore back home.</p><a class="button button-dark" href="/">Back to home ↗</a></section>', '/404'],
    ...allProjects.map(p=>['projects/'+p.slug+'.html', 'project', p.title, projectPage(p), '/projects/'+p.slug, p.description]),
  ];
  for (const [file,page,title,body,path,description] of pages) {
    await mkdir(dirname(resolve(output,file)), { recursive: true });
    await writeFile(resolve(output,file), document(page,title,body,{origin,path,description}));
  }
  if (origin) {
    await writeFile(resolve(output,'sitemap.xml'), '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+pages.filter(p=>p[1]!=='404').map(p=>'<url><loc>'+e(origin+p[4])+'</loc></url>').join('')+'</urlset>');
    await writeFile(resolve(output,'robots.txt'), 'User-agent: *\nAllow: /\nSitemap: '+origin+'/sitemap.xml\n');
  }
  console.log('Built '+pages.length+' pages and shared assets into dist/.');
}
if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) await build();
