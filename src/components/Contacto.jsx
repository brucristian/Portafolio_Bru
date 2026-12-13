import { perfil } from "../datos.js";

export default function Contacto() {
  return (
    <footer id="contacto" className="contacto">
      <h2>Hablemos</h2>
      <a className="boton" href={perfil.github} target="_blank" rel="noreferrer">
        Visitar mi GitHub
      </a>
    </footer>
  );
}
