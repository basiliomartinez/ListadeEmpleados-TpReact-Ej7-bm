import { ListGroup } from "react-bootstrap";
import EmpleadoRow from "./EmpleadoRow";

const EmpleadoList = () => {
  // POR AHORA datos de prueba, después lo sacamos a un archivo aparte
  return (
    <ListGroup>
      <EmpleadoRow
        fullName="Laya Dueñas"
        title="CEO"
        department="Business"
        pic="https://images.pexels.com/photos/3760732/pexels-photo-3760732.jpeg?auto=compress&cs=tinysrgb&w=200"
      />
      <EmpleadoRow
        fullName="Astryd Vallés"
        title="CMO"
        department="Marketing"
        pic="https://images.pexels.com/photos/3760733/pexels-photo-3760733.jpeg?auto=compress&cs=tinysrgb&w=200"
      />
      <EmpleadoRow
        fullName="Sergio Ocampo"
        title="CTO"
        department="Engineering"
        pic="https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=200"
      />
    </ListGroup>
  );
};

export default EmpleadoList;
