function Perfil() {
  return (
  <div>
  <h3> Cristian Bru </h3>
  <p> dibujar </p>
   <ul>
    <li> ser designer frontend </li>
    <li> conseguir trabajo </li>
   </ul>
   </div>
   );
}

export default function App() {
  const nombre = "Cristian";
  const hora = new Date().getHours();

  return (
    <div className="contenedor">
      <h1>Bienvenido, {nombre}</h1>
      <p>{hora < 12 ? "Buenos días" : "Buenas tardes"}</p>
      <Perfil />
    </div>
  );
}