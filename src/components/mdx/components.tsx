import { ExternalArrow } from "@/components/ui/external-arrow";
import { ImageViewer } from "./image-viewer";
import Image from "next/image";
import type { ComponentProps, ReactNode } from "react";
import { isValidElement } from "react";
import type { BundledLanguage } from "shiki";
import { CopyButton } from "./copy-button";
import { TechnologyBadge } from "@/components/technologies/technology-badge";
import { TechnologyStack } from "@/components/technologies/technology-stack";

async function CodeBlock({children}:{children?:ReactNode}) {
 const { codeToHtml, bundledLanguages } = await import("shiki");
 function isLanguage(value:string):value is BundledLanguage {return Object.hasOwn(bundledLanguages,value);}
 const code=isValidElement<{children?:ReactNode;className?:string}>(children)?children.props:null;
 const text=typeof code?.children === "string" ? code.children : "";
 const language=code?.className?.replace(/^language-/,"") ?? "text";
 const html=await codeToHtml(text,{lang:isLanguage(language)?language:"text",themes:{light:"github-light",dark:"github-dark"}});
 return <div className="code-block"><div className="code-toolbar"><span>{language}</span><CopyButton text={text}/></div><div dangerouslySetInnerHTML={{__html:html}} /></div>;
}
export function Callout({title="Note",children}:{title?:string;children:ReactNode}) {return <aside className="mdx-callout"><strong>{title}</strong><div>{children}</div></aside>;}
export function Figure({ src, alt, caption, size = "full", width, height }: {
 src: string; alt: string; caption?: string; size?: "full" | "compact"; width?: number; height?: number;
}) {
 const optimize = width && height && src.startsWith("/") && !/\.svg(?:[?#]|$)/i.test(src);
 return (
  <figure className={size === "compact" ? "mdx-figure-compact" : undefined}>
   <ImageViewer src={src} alt={alt}>{optimize ? (
    <Image src={src} alt={alt} width={width} height={height}
     sizes={size === "compact" ? "(min-width: 456px) 416px, calc(100vw - 40px)" : "(min-width: 800px) 720px, calc(100vw - 40px)"} />
   ) : <img src={src} alt={alt} width={width} height={height} loading="lazy" />}</ImageViewer>
   {caption && <figcaption>{caption}</figcaption>}
  </figure>
 );
}
export function ArchitectureDiagram(props:ComponentProps<typeof Figure>) {return <Figure {...props}/>;}
export function Terminal({children}:{children:string}) {return <div className="code-block"><div className="code-toolbar">Terminal output</div><pre><code>{children}</code></pre></div>;}
export function Video({src,title,poster}:{src:string;title:string;poster?:string}) {return <figure><video controls preload="metadata" src={src} poster={poster} aria-label={title}/><figcaption>{title}</figcaption></figure>;}
export const mdxComponents={ExternalArrow,pre:CodeBlock,Callout,Figure,ArchitectureDiagram,Terminal,Video,TechnologyBadge,TechnologyStack,
 table:(props:ComponentProps<"table">)=><div className="mdx-table"><table {...props}/></div>,
 img:(props:ComponentProps<"img">)=> typeof props.src === "string" ? <ImageViewer src={props.src} alt={props.alt ?? ""}><img {...props} loading="lazy"/></ImageViewer> : <img {...props} loading="lazy"/>,
};
