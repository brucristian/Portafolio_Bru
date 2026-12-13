import { perfil, habilidades } from "../datos.js";

export default function Inicio() {
  return (
    <section className="inicio">
      <div>
        <h1>{perfil.titular}</h1>
        <p>{perfil.resumen}</p>
        <a className="boton" href="#proyectos">Ver proyectos</a>
      </div>
      <aside className="cristal ficha">
        <h2>Con qué trabajo</h2>
        <ul>
          {habilidades.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
      </aside>
    </section>
  );
}
