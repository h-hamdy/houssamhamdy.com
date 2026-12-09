import { ExternalArrow } from "@/components/ui/external-arrow";
import { ImageViewer } from "@/components/mdx/image-viewer";
import { TechnologyStack } from "@/components/technologies/technology-stack";
import { TableOfContents } from "@/components/mdx/table-of-contents";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProjectBySlug,getProjectSlugs,getRelatedProjects } from "@/lib/content/projects";
import { compileMdx } from "@/lib/content/mdx";
import { mdxComponents } from "@/components/mdx/components";
import { ProjectsList } from "@/components/projects/projects-list";
import "@/components/mdx/content.css";

export const dynamicParams=false;
export async function generateStaticParams(){return (await getProjectSlugs()).map(slug=>({slug}));}
type Props={params:Promise<{slug:string}>};
export async function generateMetadata({params}:Props):Promise<Metadata>{
 const project=await getProjectBySlug((await params).slug);if(!project)notFound();const p=project.metadata;
 return {title:p.title,description:p.description,robots:p.draft?{index:false,follow:false}:{index:true},openGraph:{title:p.title,description:p.description,type:"article",...(p.cover?{images:[p.cover]}:{})}};
}
export default async function ProjectPage({params}:Props){
 const {slug}=await params;const document=await getProjectBySlug(slug);if(!document)notFound();
 const p=document.metadata;const {Content,toc}=await compileMdx(document.body);
 const related=await getRelatedProjects(slug);
 return <>
 <header><Link href="/projects" className="text-link">← All projects</Link>
 <div className="project-header-introduction"><h1 className="page-title">{p.title}</h1>
 <p className="project-header-description">{p.description}</p>

 <div className="mt-6"><p className="mb-2 text-sm font-semibold">Technologies</p>{p.technologies.length ? <TechnologyStack technologies={p.technologies}/> : <p className="text-sm">Awaiting verification</p>}</div>
 <div className="project-header-links" aria-label="Project links">{p.website&&<a className="project-header-link" href={p.website}>{p.title} website <span aria-hidden="true"><ExternalArrow /></span></a>}{p.demo&&<a className="project-header-link" href={p.demo}>{p.title} application <span aria-hidden="true"><ExternalArrow /></span></a>}{p.github&&<a className="project-header-link" href={p.github}>GitHub <span aria-hidden="true"><ExternalArrow /></span></a>}</div>
 </div>

 <dl className="project-header-metadata mt-6 grid gap-3 text-sm sm:grid-cols-2">
 {p.collaborators?.length? <div><dt className="font-semibold">Collaborators</dt><dd>{p.collaborators.join(", ")}</dd></div>:null}
 </dl>

 {p.cover&&<figure className="mt-6"><ImageViewer src={p.cover} alt={`${p.title} overview`}><img src={p.cover} alt={`${p.title} overview`}/></ImageViewer></figure>}
 </header>
 <div className="case-study-layout mt-10 border-t border-border pt-8">
 <TableOfContents entries={toc}/>
 <article className="mdx-content project-reading-panel"><Content components={mdxComponents}/></article>
 </div>
 {p.relatedArticles?.length?<aside className="mt-10"><h2 className="section-title">Related writing</h2><ul>{p.relatedArticles.map(article=><li key={article}><Link href={`/writing/${article}`} className="text-link">{article.replaceAll("-"," ")}</Link></li>)}</ul></aside>:null}
 {related.length>0&&<section aria-labelledby="related" className="mt-12"><h2 id="related" className="section-title">Related projects</h2><ProjectsList projects={related}/></section>}
 </>;
}
