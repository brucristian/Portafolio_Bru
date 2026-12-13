import { proyectos } from "../datos.js";

function Tarjeta({ nombre, tipo, texto }) {
  return (
    <article className="cristal proyecto">
      <h3>{nombre}</h3>
      <p>{texto}</p>
      <span>{tipo}</span>
    </article>
  );
}

export default function Proyectos() {
  return (
    <section id="proyectos">
      <h2>Proyectos</h2>
      <div className="lista">
        {proyectos.map((p) => (
          <Tarjeta key={p.nombre} {...p} />
        ))}
      </div>
    </section>
  );
}
