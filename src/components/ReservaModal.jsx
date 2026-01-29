import React, { useState } from 'react';

const ReservaModal = ({ item, type, onClose, onConfirm }) => {
  const [datosFormulario, setDatosFormulario] = useState({
    nombre: '',
    email: '',
    telefono: '',
    fecha: '',
    personas: 2,
    comentarios: ''
  });

  // ENVIAR formulario
  const enviarFormulario = (evento) => {
    evento.preventDefault();
    onConfirm(item, datosFormulario);
  };

  // ACTUALIZAR campo del formulario
  const actualizarCampo = (evento) => {
    const { name, value } = evento.target;
    setDatosFormulario({
      ...datosFormulario,
      [name]: value
    });
  };

  // NO permitir fechas pasadas
  const fechaMinima = new Date().toISOString().split('T')[0];

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(evento) => evento.stopPropagation()}>
        <div className="modal-header">
          <h2>Reserva en {item["Nombre"]}</h2>
          <button className="modal-close" onClick={onClose}>X</button>
        </div>

        <form onSubmit={enviarFormulario} className="modal-body">
          {/* Nombre completo */}
          <div className="form-group">
            <label>Nombre completo *</label>
            <input
              type="text"
              name="nombre"
              value={datosFormulario.nombre}
              onChange={actualizarCampo}
              required
            />
          </div>

          {/* Email */}
          <div className="form-group">
            <label>Email *</label>
            <input
              type="email"
              name="email"
              value={datosFormulario.email}
              onChange={actualizarCampo}
              required
            />
          </div>

          {/* Teléfono */}
          <div className="form-group">
            <label>Teléfono *</label>
            <input
              type="tel"
              name="telefono"
              value={datosFormulario.telefono}
              onChange={actualizarCampo}
              required
            />
          </div>

          {/* Fecha y Personas en dos columnas */}
          <div className="form-row">
            <div className="form-group">
              <label>Fecha *</label>
              <input
                type="date"
                name="fecha"
                value={datosFormulario.fecha}
                onChange={actualizarCampo}
                min={fechaMinima}
                required
              />
            </div>

            <div className="form-group">
              <label>{type === 'hotel' ? 'Habitaciones' : 'Personas'} *</label>
              <input
                type="number"
                name="personas"
                value={datosFormulario.personas}
                onChange={actualizarCampo}
                min="1"
                max="20"
                required
              />
            </div>
          </div>

          {/* Comentarios opcionales */}
          <div className="form-group">
            <label>Comentarios adicionales</label>
            <textarea
              name="comentarios"
              value={datosFormulario.comentarios}
              onChange={actualizarCampo}
              rows="3"
              placeholder="Preferencias, alergias, peticiones especiales..."
            />
          </div>

          {/* Botones */}
          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancelar
            </button>
            <button type="submit" className="btn btn-primary">
              Confirmar Reserva
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ReservaModal;
