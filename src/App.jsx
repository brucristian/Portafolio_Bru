
const proyectos = [
  { n: "01", nombre: "GYMSAAS", tipo: "SaaS full-stack para gimnasios", texto: "Miembros, membresías, inventario, ventas, caja y dashboard. React, Node.js y PostgreSQL, desplegado en Vercel y Render.", link: "https://github.com/brucristian/GymSaas" },
  { n: "02", nombre: "UNISCHEDULER", tipo: "Gestión académica en Java", texto: "Automatiza la matrícula validando prerrequisitos, cruces de horario y créditos. JavaFX con arquitectura hexagonal.", link: "https://github.com/brucristian/Proyecto-gestion-academica" },
  { n: "03", nombre: "MONITOR IOT", tipo: "ESP32 + Kotlin", texto: "Mide consumo eléctrico en tiempo real con sensores ZMPT101B y SCT-013, alertas por Wi-Fi y app móvil.", link: "https://github.com/brucristian/Proyecto_IOT_Consumo_De_Energia" },
  { n: "04", nombre: "STORMFLOW", tipo: "Python · Grafos", texto: "Simulación de la red de alcantarillado de Ciudad Bicentenario como grafo dirigido, con render 3D y reportes.", link: "https://github.com/brucristian" },
];
const skills = ["Java","JavaScript","React","Node.js","Python","Kotlin","C++","PostgreSQL","HTML / CSS","Git & GitHub","Power BI","Excel"];
const proceso = [["01","DESCUBRIR","Entender el problema real antes de escribir código."],["02","DISEÑAR","Pensar la estructura: datos, pantallas y flujo."],["03","DESARROLLAR","Construir por partes, probando cada pieza."],["04","DESPLEGAR","Publicar, medir y mejorar con usuarios reales."]];
export default function App(){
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
   <a href="https://www.linkedin.com/in/cristian-alejandro-bru-cano-81ab66443/" target="_blank" rel="noreferrer">in LinkedIn</a>
   <span>☎ 300 665 4438</span><span>⌖ Cartagena de Indias, Colombia</span></div></footer>
 </div>);
}
