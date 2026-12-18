"use client";
import {useState} from "react";
import {ArrowUpRight} from "lucide-react";
const id=process.env.NEXT_PUBLIC_FORMSPREE_ID;
export default function Contact({email}){
 const [status,set]=useState("");
 async function send(e){
 e.preventDefault();
 const form=e.currentTarget,data=new FormData(form);
 if(!id){
 const {name,email:from,subject,message}=Object.fromEntries(data);
 location.href="mailto:"+email+"?subject="+encodeURIComponent(subject)+"&body="+encodeURIComponent(message+"\n\n"+name+" · "+from);
 set("Completa el envío en tu aplicación de correo.");return;
 }
 set("Enviando…");
 try{
 const res=await fetch("https://formspree.io/f/"+id,{method:"POST",body:data,headers:{Accept:"application/json"}});
 if(!res.ok)throw Error();
 form.reset();set("Mensaje enviado. ¡Gracias por contactar!");
 }catch{set("No se pudo enviar. Inténtalo de nuevo o escríbeme a "+email)}
 }
 return <form onSubmit={send} className="grid gap-6 sm:grid-cols-2">
 <label>Nombre<input name="name" autoComplete="name" required/></label>
 <label>Correo electrónico<input type="email" autoComplete="email" name="email" required/></label>
 <label className="sm:col-span-2">Asunto<input name="subject" required/></label>
 <label className="sm:col-span-2">Mensaje<textarea name="message" rows={4} required/></label>
 <button className="btn w-fit" disabled={status==="Enviando…"}>{id?"Enviar mensaje":"Abrir mi correo"} <ArrowUpRight size={18}/></button>
 <p role="status">{status}</p></form>
}
