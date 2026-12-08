"use client";
import { useState } from "react";
export function CopyButton({text}:{text:string}) {
 const [message,setMessage]=useState("Copy code");
 return <button type="button" className="text-link min-h-11 text-sm" aria-live="polite" onClick={async()=>{try{await navigator.clipboard.writeText(text);setMessage("Copied");}catch{setMessage("Could not copy — select the code manually");}}}>{message}</button>;
}
