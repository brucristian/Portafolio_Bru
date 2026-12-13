import Menu from "./components/Menu.jsx";
import Inicio from "./components/Inicio.jsx";
import Proyectos from "./components/Proyectos.jsx";
import Contacto from "./components/Contacto.jsx";

export default function App() {
  return (
    <>
      <Menu />
      <main>
        <Inicio />
        <Proyectos />
        <Contacto />
      </main>
    </>
  );
}
