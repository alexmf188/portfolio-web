"use client";
import {useEffect,useState} from "react";
import {Menu,X,ArrowUpRight} from "lucide-react";
const links=[["inicio","Inicio"],["sobre-mi","Sobre mí"],["proyectos","Proyectos"],["trayectoria","Trayectoria"],["habilidades","Habilidades"]];
export default function Header(){
 const [open,toggle]=useState(false),[active,set]=useState("inicio");
 useEffect(()=>{
 function update(){set([...links,["contacto"]].filter(([id])=>document.getElementById(id).getBoundingClientRect().top<=innerHeight*.32).at(-1)?.[0]||"inicio")}
 update();window.addEventListener("scroll",update);
 return ()=>window.removeEventListener("scroll",update)
 },[]);
 return <header onKeyDown={e=>{if(e.key==="Escape")toggle(false)}}><div className="wrap flex items-center justify-between">
 <a href="#inicio" className="brand" aria-label="Alex Morcillo, inicio" onClick={()=>toggle(false)}>AM<span>.</span></a>
 <nav id="menu" aria-label="Principal" className={open?"open":""}>{links.map(([id,label])=><a key={id} href={"#"+id} aria-current={active===id?"location":undefined} onClick={()=>toggle(false)}>{label}</a>)}</nav>
 <div className="flex items-center gap-5"><a className="btn" href="#contacto" onClick={()=>toggle(false)}>Contacto <ArrowUpRight size={17}/></a>
 <button aria-controls="menu" aria-label="Menú" aria-expanded={open} className="lg:hidden" onClick={()=>toggle(!open)}>{open?<X/>:<Menu/>}</button></div></div></header>
}
