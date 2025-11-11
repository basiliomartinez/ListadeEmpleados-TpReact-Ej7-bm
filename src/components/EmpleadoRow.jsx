import { ListGroup, Row, Col, Badge } from "react-bootstrap";
import EmpleadoAvatar from "./EmpleadoAvatar";

const EmpleadoRow = ({ fullName, title, department, pic }) => {
  return (
    <ListGroup.Item>
      <Row className="align-items-center py-2">
        <Col md={2} className="text-center">
          <EmpleadoAvatar pic={pic} />
        </Col>
        <Col md={10}>
          <h5 className="mb-1">{fullName}</h5>
          <p className="mb-1">{title}</p>
          <Badge bg="info">{department}</Badge>
        </Col>
      </Row>
    </ListGroup.Item>
  );
};

export default EmpleadoRow;
