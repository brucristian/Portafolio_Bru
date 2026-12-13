import { useEffect, useState } from "react";

function Tarjeta({ name, description, language, html_url }) {
  return (
    <article className="cristal proyecto">
      <h3><a href={html_url} target="_blank" rel="noreferrer">{name}</a></h3>
      <p>{description || "Sin descripción todavía."}</p>
      <span>{language}</span>
    </article>
  );
}

export default function Proyectos() {
  const [repos, setRepos] = useState([]);
  const [mensaje, setMensaje] = useState("Cargando proyectos...");

  useEffect(() => {
    fetch("https://api.github.com/users/brucristian/repos?sort=updated")
      .then((res) => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then((datos) => {
        setRepos(datos.filter((r) => !r.fork));
        setMensaje("");
      })
      .catch(() => setMensaje("No se pudieron cargar los proyectos."));
  }, []);

  return (
    <section id="proyectos">
      <h2>Proyectos</h2>
      {mensaje && <p>{mensaje}</p>}
      <div className="lista">
        {repos.map((r) => (
          <Tarjeta key={r.id} {...r} />
        ))}
      </div>
    </section>
  );
}