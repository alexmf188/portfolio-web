import Header from "./header";
import Contact from "./contact";
import {jobs,education,skills} from "./data";
import {ArrowUpRight,Download,Gamepad2,BookOpen,Plane,Box,Mail,Phone,MapPin,Link2,ArrowUp,ArrowDown,CodeXml} from "lucide-react";
const email="alexmf188@gmail.com";
const info=[[Mail,email,"mailto:"+email],[Phone,"+34 602 106 614","tel:+34602106614"],[Link2,"linkedin.com/in/alex-morcillo","https://www.linkedin.com/in/alex-morcillo"],[MapPin,"Vallirana, Cataluña, España"]];
function ContactDetails({showLocation=false}){return <address>{info.filter(([, ,url])=>showLocation || url).map(([Icon,label,url])=><div key={label} className="flex items-center gap-3"><Icon size={19}/>{url?<a href={url}>{label}</a>:label}</div>)}</address>}
function Title({n,children}){return <h2><small>/{n}</small>{children}</h2>}
export default function Home(){return <>
<Header/>
<main>
<section id="inicio"><div className="wrap hero">
<div className="intro">
<div className="mono flex items-center gap-3"><span className="dot"/>Disponible para trabajar</div>
<h1>Alex<br/>Morcillo<span>.</span></h1>
<p className="role"><CodeXml/>Maquetador web junior</p>
<p className="lead">Busco mi primera oportunidad en frontend. Combino HTML, CSS y React con seis años de experiencia en soporte de aplicaciones en Mango.</p>
<div className="flex flex-wrap gap-4"><a className="btn" href="#contacto">Hablemos <ArrowUpRight size={19}/></a><a className="btn outlineBtn" href="/cv-alex-morcillo.pdf" download>Descargar CV <Download size={17}/></a></div>
</div>
<figure><div className="portrait"><img src="/alex.png" width="480" height="480" alt="Alex Morcillo Fulgencio"/><i/><i/><i/><i/></div>
<figcaption className="flex justify-between"><span className="flex items-center gap-2"><MapPin size={14}/>Vallirana, ES</span></figcaption></figure>
<a href="#sobre-mi" className="scroll"><ArrowDown size={16}/>Explorar</a>
</div></section>
<section id="sobre-mi"><div className="wrap"><Title n="01">Sobre mí</Title>
<div className="cols"><ContactDetails showLocation/>
<div><p>Soy Alex Morcillo Fulgencio. En Mango trabajé entre los equipos de negocio y desarrollo. Cuando una tienda comunicaba un problema con un pedido, investigaba los datos, buscaba la causa y documentaba la solución para el resto del equipo.</p>
<p className="mt-5">Ahora quiero aplicar esa experiencia a la maquetación web. Me interesa cómo cambia una interfaz al pasar del escritorio al móvil y cómo mantenerla clara en ambos. He certificado mis conocimientos de React en HackerRank y quiero seguir aprendiendo en un equipo frontend.</p>
<h3 className="mt-9">En mi tiempo libre</h3><div className="hobbies">{[[Gamepad2,"Videojuegos"],[BookOpen,"Lectura"],[Plane,"Viajes"],[Box,"Impresión 3D"]].map(([Icon,name])=><div key={name}><Icon/>{name}</div>)}</div></div></div></div></section>
<section id="proyectos"><div className="wrap"><Title n="02">Proyectos destacados</Title></div></section>
<section id="trayectoria"><div className="wrap"><Title n="03">Trayectoria</Title>
{[["Experiencia profesional",jobs],["Formación y certificaciones",education]].map(([label,list])=><div key={label} className="cols history"><h3>{label}</h3><div>{list.map(([date,title,place,detail])=><article key={title}><div className="mono">{date}</div><h4>{title}</h4><strong>{place}</strong>{detail&&<p>{detail}</p>}</article>)}</div></div>)}</div></section>
<section id="habilidades"><div className="wrap"><Title n="04">Habilidades</Title>{skills.map(([label,detail])=><div className="cols skill" key={label}><h3>{label}</h3><p>{detail}</p></div>)}</div></section>
<section id="contacto"><div className="wrap"><Title n="05">Contacto</Title><div className="cols"><div><h3>¿Hablamos?</h3><p className="my-4">Si buscas un maquetador junior para tu equipo, me encantará conocer la oferta.</p><ContactDetails/></div><Contact email={email}/></div></div></section>
</main><footer><div className="wrap flex justify-between gap-5">© {new Date().getFullYear()} Alex Morcillo Fulgencio<a href="#inicio" className="flex gap-2 items-center">Volver arriba <ArrowUp size={16}/></a></div></footer></>}
