import { perfil } from "../datos.js";

export default function Menu() {
  return (
    <header className="menu cristal">
      <strong>{perfil.nombre}</strong>
      <nav>
        <a href="#proyectos">Proyectos</a>
        <a href="#contacto">Contacto</a>
      </nav>
    </header>
  );
}
