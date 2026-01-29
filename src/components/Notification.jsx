import React, { useEffect } from 'react';

const Notification = ({ message, type, onClose }) => {
  // AUTO-CERRAR notificación después de 5 segundos
  useEffect(() => {
    const temporizador = setTimeout(onClose, 5000);
    return () => clearTimeout(temporizador);
  }, [onClose]);

  // DETERMINAR icono según el tipo
  let icono = 'INFO';
  if (type === 'success') icono = 'OK';
  if (type === 'error') icono = 'ERROR';

  return (
    <div className={`notification notification-${type}`}>
      <span className="notification-icon">{icono}</span>
      <span className="notification-message">{message}</span>
      <button className="notification-close" onClick={onClose}>
        X
      </button>
    </div>
  );
};

export default Notification;
