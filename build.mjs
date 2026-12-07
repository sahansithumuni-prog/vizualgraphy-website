import {readFile,writeFile,mkdir,cp,rm} from 'node:fs/promises';
const root=new URL('./',import.meta.url);const path=s=>new URL(s,root);
const projects=JSON.parse(await readFile(path('content/projects.json'),'utf8'));
if(!Array.isArray(projects))throw Error('projects.json must be an array');
for(const p of projects){if(!p||typeof p.title!=='string'||!p.title.trim())throw Error('Every project needs a title');}
const template=await readFile(path('site/index.html'),'utf8');
if(!template.includes('__PROJECT_DATA__'))throw Error('Missing data marker');
await rm(path('dist/'),{recursive:true,force:true});await mkdir(path('dist/'),{recursive:true});
const data=JSON.stringify(projects.filter(p=>p.published===true)).replace(/</g,'\\u003c');
await writeFile(path('dist/index.html'),template.replace('__PROJECT_DATA__',()=>data));
await cp(path('media/'),path('dist/media/'),{recursive:true});
console.log('Built '+projects.filter(p=>p.published===true).length+' published projects into dist/');
