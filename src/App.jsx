import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
gsap.registerPlugin(ScrollTrigger);

const proyectos = [
  { n: "01", nombre: "GYMSAAS", tipo: "SaaS full-stack para gimnasios", texto: "Miembros, membresías, inventario, ventas, caja y dashboard. React, Node.js y PostgreSQL, desplegado en Vercel y Render.", link: "https://github.com/brucristian/GymSaas" },
  { n: "02", nombre: "UNISCHEDULER", tipo: "Gestión académica en Java", texto: "Automatiza la matrícula validando prerrequisitos, cruces de horario y créditos. JavaFX con arquitectura hexagonal.", link: "https://github.com/brucristian/Proyecto-gestion-academica" },
  { n: "03", nombre: "MONITOR IOT", tipo: "ESP32 + Kotlin", texto: "Mide consumo eléctrico en tiempo real con sensores ZMPT101B y SCT-013, alertas por Wi-Fi y app móvil.", link: "https://github.com/brucristian/Proyecto_IOT_Consumo_De_Energia" },
  { n: "04", nombre: "STORMFLOW", tipo: "Python · Grafos", texto: "Simulación de la red de alcantarillado de Ciudad Bicentenario como grafo dirigido, con render 3D y reportes.", link: "https://github.com/brucristian" },
];
const skills = ["Java","JavaScript","React","Node.js","Python","Kotlin","C++","PostgreSQL","HTML / CSS","Git & GitHub","Power BI","Excel"];
const proceso = [["01","DESCUBRIR","Entender el problema real antes de escribir código."],["02","DISEÑAR","Pensar la estructura: datos, pantallas y flujo."],["03","DESARROLLAR","Construir por partes, probando cada pieza."],["04","DESPLEGAR","Publicar, medir y mejorar con usuarios reales."]];
export default function App(){
 useEffect(()=>{
  const lenis=new Lenis({duration:1.15,smoothWheel:true});
  lenis.on("scroll",ScrollTrigger.update);
  const tick=(t)=>lenis.raf(t*1000);
  gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
  const ctx=gsap.context(()=>{
   gsap.from(".fondo",{yPercent:35,opacity:0,duration:1.1,ease:"power3.out"});
   gsap.from(".foto",{y:90,opacity:0,scale:.96,duration:1.2,delay:.15,ease:"power3.out"});
   gsap.from(".hero-texto > *",{y:44,opacity:0,stagger:.1,duration:.9,delay:.3,ease:"power3.out"});
   gsap.from(".cifras > div",{x:44,opacity:0,stagger:.12,duration:.8,delay:.55,ease:"power3.out"});
   gsap.to(".fondo",{xPercent:-4,scrollTrigger:{trigger:".hero",start:"top top",end:"bottom top",scrub:1}});
   gsap.to(".foto",{y:60,scrollTrigger:{trigger:".hero",start:"top top",end:"bottom top",scrub:1}});
   gsap.utils.toArray(".seccion,.contacto").forEach(el=>{
     gsap.from(el,{y:70,opacity:0,duration:1,ease:"power3.out",scrollTrigger:{trigger:el,start:"top 82%"}});
   });
   gsap.utils.toArray(".tarjeta").forEach((el,i)=>{
     gsap.from(el,{y:56,opacity:0,duration:.8,delay:i*.08,ease:"power3.out",scrollTrigger:{trigger:el,start:"top 88%"}});
   });
  });
  return ()=>{ctx.revert();gsap.ticker.remove(tick);lenis.destroy();};
 },[]);
 return (<div className="pagina">
  <header className="barra"><span>DESARROLLADOR DE SOFTWARE<br/>ESTUDIANTE DE INGENIERÍA DE SISTEMAS</span><span className="disp">DISPONIBLE PARA PRÁCTICAS Y PROYECTOS ✦</span></header>
  <section className="hero"><div className="fondo">PORTAFOLIO</div>
   <img className="foto" src={import.meta.env.BASE_URL+"cristian.png"} alt="Cristian Bru"/>
   <div className="hero-texto"><p className="hola">Hola, soy</p><h1>CRISTIAN<br/>BRU</h1>
   <p className="rol">DESARROLLADOR &<br/>ESTUDIANTE DE SISTEMAS</p>
   <p className="resumen">Construyo aplicaciones web, de escritorio e IoT desde Cartagena. Java es mi base; React y Node.js, mi salto full-stack.</p>
   <p className="estado">● DISPONIBLE EN CARTAGENA · REMOTO</p></div>
   <div className="cifras"><div><strong>19</strong><span>REPOS EN GITHUB</span></div><div><strong>5</strong><span>PROYECTOS DESTACADOS</span></div><div><strong>4.º</strong><span>SEMESTRE · U. DE CARTAGENA</span></div></div>
  </section>

  <section className="seccion"><h2>QUIÉN SOY</h2>
   <p>Estudiante de Ingeniería de Sistemas enfocado en la web. Construyo aplicaciones completas, de la interfaz a la base de datos, y me importa que el código se entienda y que la experiencia se sienta bien.</p>
   <div className="ficha">
    <div><strong>DESDE</strong>Cartagena de Indias, Colombia</div>
    <div><strong>IDIOMAS</strong>Español nativo · Inglés A1 en aprendizaje · Japonés con Duolingo</div>
    <div><strong>HOBBIES</strong>Gimnasio, videojuegos y aprender tecnologías nuevas</div>
    <div><strong>ENFOQUE</strong>Java, React, Node.js y diseño de interfaces</div>
   </div>
  </section>
  <section className="seccion"><h2>DEMO EN VIVO</h2>
   <a className="demo" href="https://gym-saas-seven-drab.vercel.app" target="_blank" rel="noreferrer">
    <span>ENTRA Y PRUÉBALO →</span><h3>GymSaaS</h3>
    <p>Sistema SaaS para gimnasios: miembros, membresías, inventario, ventas, caja y dashboard. React, Node.js y PostgreSQL, desplegado en Vercel y Render.</p>
   </a>
  </section>
  <section className="seccion"><h2>TECNOLOGÍAS</h2>
   <div className="categorias">
    <div className="cat"><h3>Frontend</h3><p>Lo que la gente ve y toca: interfaces claras y rápidas.</p><ul>
     <li><b>React</b> — interfaces por componentes</li><li><b>JavaScript</b> — el lenguaje del navegador</li><li><b>HTML / CSS</b> — estructura, diseño y animación</li></ul></div>
    <div className="cat"><h3>Backend</h3><p>La lógica que mantiene todo funcionando.</p><ul>
     <li><b>Java</b> — mi base, más de 22.000 líneas en mis repos</li><li><b>Node.js</b> — JavaScript en el servidor</li><li><b>Python</b> — datos, grafos y automatización</li></ul></div>
    <div className="cat"><h3>Datos y despliegue</h3><p>Donde vive la información y cómo llega a producción.</p><ul>
     <li><b>PostgreSQL</b> — base de datos relacional</li><li><b>Vercel y Render</b> — despliegue en la nube</li><li><b>Git y GitHub</b> — versiones y colaboración</li></ul></div>
    <div className="cat"><h3>Diseño y datos</h3><p>Presentar bien y entender números.</p><ul>
     <li><b>Canva</b> — piezas visuales y contenido</li><li><b>Power BI y Excel</b> — análisis y reportes</li><li><b>Marketing digital</b> — contenido para negocios</li></ul></div>
   </div>
  </section>
  <section className="seccion"><h2>CÓMO TRABAJO</h2>
   <div className="logros">
    <div className="logro"><strong>Precisión</strong><p>Atención al detalle en conteos, datos y código.</p></div>
    <div className="logro"><strong>Autonomía</strong><p>Proyectos completos por mi cuenta, de la idea al despliegue.</p></div>
    <div className="logro"><strong>Servicio</strong><p>Experiencia atendiendo clientes en gimnasio, restaurante y tienda.</p></div>
    <div className="logro"><strong>Aprendizaje rápido</strong><p>Curioso y preguntón: no me gusta quedarme con la duda.</p></div>
   </div>
  </section>
  <section className="seccion"><div className="cabecera"><h2>PROYECTOS SELECCIONADOS</h2><a href="https://github.com/brucristian" target="_blank" rel="noreferrer">VER TODO EN GITHUB →</a></div>
   <div className="grid-proyectos">{proyectos.map(p=>(<a className="tarjeta" key={p.n} href={p.link} target="_blank" rel="noreferrer"><span className="num">{p.n}</span><h3>{p.nombre}</h3><p className="tipo">{p.tipo}</p><p>{p.texto}</p><span className="flecha">→</span></a>))}</div>
  </section>
  <section className="seccion dos">
   <div><h2>EDUCACIÓN & SKILLS</h2><p className="rojo">EDUCACIÓN</p>
   <p><strong>Ingeniería de Sistemas</strong> — Universidad de Cartagena<br/>En curso, cuarto semestre · Graduación prevista 2030</p>
   <p><strong>Bachiller</strong> — I.E. Madre Laura, Sede Andalucía · 2021</p><p className="rojo">SKILLS</p>
   <div className="chips">{skills.map(s=><span key={s}>{s}</span>)}</div></div>
   <div><h2>MI PROCESO</h2>{proceso.map(([n,t,d])=>(<div className="paso" key={n}><span>{n}</span><div><strong>{t}</strong><p>{d}</p></div></div>))}</div>
   <aside className="cita"><p>“El buen software no es solo cómo se ve, es cómo resuelve.”</p><p className="firma">Cristian Bru</p><p>CONSTRUYAMOS ALGO GRANDE JUNTOS ✦</p></aside>
  </section>
  <footer className="contacto"><div><h2>TRABAJEMOS<br/>JUNTOS ✦</h2><p>Busco prácticas y proyectos donde combine tecnología y servicio al cliente.</p></div>
   <div className="datos"><a href="mailto:cristianbruc11@gmail.com">✉ cristianbruc11@gmail.com</a>
   <a href="https://github.com/brucristian" target="_blank" rel="noreferrer">⌘ github.com/brucristian</a>
   <a href="https://www.linkedin.com/in/cristian-bru-cano/" target="_blank" rel="noreferrer">in LinkedIn</a>
   <span>☎ 300 665 4438</span><span>⌖ Cartagena de Indias, Colombia</span></div></footer>
 </div>);
}
