// Native Node checks; Node 26 strips types without adding a test framework.
import {stripTypeScriptTypes} from 'node:module';
import {readFile,writeFile,mkdir,mkdtemp,rm} from 'node:fs/promises';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import assert from 'node:assert/strict';
await mkdir('output/content-check',{recursive:true});
for(const name of ['project-schema','project-reader','mdx']){
 let source=await readFile(`src/lib/content/${name}.ts`,'utf8');
 source=source.replace('import "server-only";','');
 const result=stripTypeScriptTypes(source).replace('"./project-schema"','"./project-schema.mjs"');
 await writeFile(`output/content-check/${name}.mjs`,result);
}
const {PROJECT_CATEGORIES}=await import('../../output/content-check/project-schema.mjs');
assert.deepEqual(PROJECT_CATEGORIES,['Full-stack','Backend','AI','Unix','Networking','DevOps','Graphics','Algorithms']);
const {parseProject,readProjects,visibleProjects}=await import('../../output/content-check/project-reader.mjs');
const {compileMdx}=await import('../../output/content-check/mdx.mjs');
const source=await readFile('content/projects/paketfix.mdx','utf8');
assert.equal(parseProject(source,'paketfix').metadata.slug,'paketfix');
assert.throws(()=>parseProject(source.replace(/^categories:.*$/m,'categories: [Production]'),'invalid-category'));
assert.throws(()=>parseProject(source.replace(/^slug:.*$/m,'slug: ../escape'),'bad'));
assert.throws(()=>parseProject(source.replace('startDate: null','startDate: 2025-02-30'),'date'));
assert.equal(parseProject(source,'published-with-unknown-date').metadata.draft,false);
assert.equal(parseProject(source,'published-with-unknown-date').metadata.startDate,null);
assert.throws(()=>parseProject(source.replace(/^technologies:.*$/m,'technologies: []'),'publication'));
const draft = parseProject(source.replace(/^draft:.*$/m,'draft: true'),'draft');
const published = parseProject(source,'published');
assert.deepEqual(visibleProjects([draft,published],true),[published]);
const directory=await mkdtemp(join(tmpdir(),'project-content-check-'));
try{
 await writeFile(join(directory,'one.mdx'),source);await writeFile(join(directory,'two.mdx'),source);
 await assert.rejects(readProjects(directory),/Duplicate project slug/);
}finally{await rm(directory,{recursive:true,force:true});}
const documents=await readProjects('content/projects');
for(const [slug,categories] of [['paketfix',['Full-stack','Backend']],['webserv',['Networking','Unix']],['minishell',['Unix']],['libft',['Algorithms']]])
 assert.deepEqual(documents.find(document=>document.metadata.slug===slug)?.metadata.categories,categories);
assert.deepEqual(visibleProjects(documents,true),documents.filter(document=>!document.metadata.draft));
assert.equal(visibleProjects(documents,false).length,documents.length);
const libft=documents.find(document=>document.metadata.slug==='libft');
assert.ok(libft);
assert.equal(libft.metadata.github,'https://github.com/h-hamdy/42-cursus-libft');
const libftContent=await compileMdx(libft.body);
assert.deepEqual(libftContent.toc.map(entry=>entry.title),['Overview','The challenge','Architecture','Technical implementation','Key decisions','What I learned']);
const {toc}=await compileMdx('## Overview\n\n## Overview\n\n```js\n// ## not a heading\n```\n\n| A | B |\n| - | - |\n| 1 | 2 |');
assert.deepEqual(toc.map(e=>e.id),['overview','overview-1']);
await assert.rejects(compileMdx('# Invalid body h1'),/template supplies/);
console.log('Content checks passed: discovery, schema, dates, publishing requirements, duplicate slugs, production draft exclusion, TOC uniqueness, code-fence exclusion and MDX compilation.');
