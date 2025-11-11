const EmpleadoAvatar = ({ pic }) => {
  return (
    <img
      src={pic}
      alt="avatar empleado"
      className="empleado-avatar img-fluid rounded-circle"
    />
  );
};

export default EmpleadoAvatar;
