import React, { useState } from 'react';

const ValoracionModal = ({ item, onClose, onConfirm }) => {
  const [rating, setRating] = useState(0);
  const [ratingEnHover, setRatingEnHover] = useState(0);
  const [comentario, setComentario] = useState('');
  const [nombre, setNombre] = useState('');

  // ENVIAR valoración
  const enviarValoracion = (evento) => {
    evento.preventDefault();

    if (rating === 0) {
      alert('Por favor, selecciona una valoración');
      return;
    }

    onConfirm(item, { rating, comentario, nombre });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(evento) => evento.stopPropagation()}>
        <div className="modal-header">
          <h2>Valorar {item["Nombre"]}</h2>
          <button className="modal-close" onClick={onClose}>X</button>
        </div>

        <form onSubmit={enviarValoracion} className="modal-body">
          {/* Campo nombre opcional */}
          <div className="form-group">
            <label>Tu nombre (opcional)</label>
            <input
              type="text"
              value={nombre}
              onChange={(evento) => setNombre(evento.target.value)}
              placeholder="Anónimo"
            />
          </div>

          {/* Selector de estrellas */}
          <div className="form-group rating-input">
            <label>Tu valoración *</label>
            <div className="stars-input">
              {[1, 2, 3, 4, 5].map((estrella) => (
                <span
                  key={estrella}
                  className={`star-input ${
                    estrella <= (ratingEnHover || rating) ? 'filled' : ''
                  }`}
                  onClick={() => setRating(estrella)}
                  onMouseEnter={() => setRatingEnHover(estrella)}
                  onMouseLeave={() => setRatingEnHover(0)}
                >
                  ★
                </span>
              ))}
            </div>
          </div>

          {/* Campo comentario */}
          <div className="form-group">
            <label>Comentario (opcional)</label>
            <textarea
              value={comentario}
              onChange={(evento) => setComentario(evento.target.value)}
              rows="4"
              placeholder="Comparte tu experiencia..."
            />
          </div>

          {/* Botones */}
          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancelar
            </button>
            <button type="submit" className="btn btn-primary">
              Enviar Valoración
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ValoracionModal;
