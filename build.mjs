import {readFile,writeFile,mkdir,cp,rm} from 'node:fs/promises';
const root=new URL('./',import.meta.url);const path=s=>new URL(s,root);
const projects=JSON.parse(await readFile(path('content/projects.json'),'utf8'));
const site=JSON.parse(await readFile(path('content/site.json'),'utf8'));
if(!Array.isArray(projects))throw Error('projects.json must be an array');
for(const p of projects){if(!p||typeof p.title!=='string'||!p.title.trim())throw Error('Every project needs a title');}
const template=await readFile(path('site/index.html'),'utf8');
if(!template.includes('__PROJECT_DATA__'))throw Error('Missing project data marker');
if(!template.includes('__SITE_DATA__'))throw Error('Missing site data marker');
await rm(path('dist/'),{recursive:true,force:true});
await mkdir(path('dist/'),{recursive:true});
const jsonSafe=(obj)=>JSON.stringify(obj).replace(/</g,'\\u003c');
const out=template
  .replace('__PROJECT_DATA__',()=>jsonSafe(projects.filter(p=>p.published===true)))
  .replace('__SITE_DATA__',()=>jsonSafe(site));
await writeFile(path('dist/index.html'),out);
await cp(path('media/'),path('dist/media/'),{recursive:true});
console.log('Built '+projects.filter(p=>p.published===true).length+' published projects into dist/');
