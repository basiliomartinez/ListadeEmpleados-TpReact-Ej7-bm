import "bootstrap/dist/css/bootstrap.min.css";
import { Container } from "react-bootstrap";
import EmpleadoList from "./components/EmpleadoList";
import "./App.css";

function App() {
  return (
    <>
      <header className="py-3 text-center">
        <h1 className="display-6">Lista de empleados</h1>
        <h1>HOLA MUNDO</h1>
      </header>

      <Container className="my-4">
        <EmpleadoList />
      </Container>
    </>
  );
}

export default App;
