import "./styles.css";
import Saludo from "./Componentes/Saludo";
import MatematicasMagicas from "./Componentes/MatematicasMagicas";
import TarjetaUsuario from "./Componentes/TarjetaUsuario";
import BotonLike from "./Componentes/BotonLike";

function App() {
  return (
    <div className="App">
      <h1>Lista de Jugadores</h1>

      <Saludo />
      <MatematicasMagicas />
      <BotonLike />

      <TarjetaUsuario nombre="Lucía" juegoFavorito="Valorant" />
      <TarjetaUsuario nombre="Marcos" juegoFavorito="Minecraft" />
      <TarjetaUsuario nombre="Sofía" juegoFavorito="Elden Ring" />
    </div>
  );
}

export default App;