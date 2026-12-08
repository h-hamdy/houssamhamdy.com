import "server-only";
import { evaluate } from "@mdx-js/mdx";
import * as runtime from "react/jsx-runtime";
import remarkGfm from "remark-gfm";

export interface TocEntry { id:string; title:string; depth:number }
interface Node {type:string;tagName?:string;value?:string;properties?:Record<string,unknown>;children?:Node[]}
export async function compileMdx(source:string) {
 const toc:TocEntry[]=[];const used=new Set<string>();
 function headings(){return (tree:Node)=>{
  function text(node:Node):string{return node.value ?? node.children?.map(text).join("") ?? "";}
  function walk(node:Node){
   if(node.tagName && /^h[1-6]$/.test(node.tagName)){
    const depth=Number(node.tagName.slice(1));
    if(depth===1)throw new Error("Use ## or lower headings; the project template supplies the page h1");
    const title=text(node);const base=title.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"") || "section";
    let id=base;let count=1;while(used.has(id))id=`${base}-${count++}`;used.add(id);
    node.properties={...node.properties,id};if(depth===2)toc.push({id,title,depth});
    node.children=[{type:"element",tagName:"a",properties:{href:`#${id}`,className:["heading-anchor"]},children:node.children??[]}];
   }
   for(const child of node.children??[])walk(child);
  }walk(tree);
 };}
 const result=await evaluate(source,{...runtime,remarkPlugins:[remarkGfm],rehypePlugins:[headings]});
 return {Content:result.default,toc};
}
