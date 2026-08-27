import Header from "./componentes/header/Header";
import Cuentaregresiva from "./componentes/cuentaregresiva/Cuentaregresiva";
import Agenda from "./componentes/agenda/Agenda";
import DressCode from "./componentes/dresscode/DressCode";
import AlbumFotos from "./componentes/albumfotos/AlbumFotos";
import Confirmacion from "./componentes/confirmacion/Confirmacion";
function App() {
  return (
    <>
      <Header />
      <Cuentaregresiva/>
      <Agenda/>
  <DressCode />
  <AlbumFotos />
  <Confirmacion />
    </>
  );
}

export default App;
