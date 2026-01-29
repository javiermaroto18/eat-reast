import React from 'react';

const Card = ({ item, type, onReserve, onRate }) => {
  // Abrir ubicación en Google Maps
  function buscarEnMapa() {
    const nombreCompleto = `${item["Nombre"]}, ${item["Dirección"]}, ${item["Municipio"]}, Murcia`;
    const urlEncoded = encodeURIComponent(nombreCompleto);
    const urlMaps = `https://www.google.com/maps/search/?api=1&query=${urlEncoded}`;
    window.open(urlMaps, '_blank');
  }

  const rating = item.computedRating || 0;

  // OBTENER primera imagen disponible de la API
  let imagenURL = item["Foto 1"] || null;
  let tieneImagen = imagenURL ? true : false;

  return (
    <div className="card">
      {/* Imagen del establecimiento */}
      <div className="card-image-section">
        {tieneImagen ? (
          <img src={imagenURL} alt={item["Nombre"]} className="card-image" />
        ) : (
          <div className={`card-img-placeholder ${type}`}>
            {type === 'hotel' ? 'BED' : 'FOOD'}
          </div>
        )}
      </div>

      {/* Nombre y valoración */}
      <div className="card-header">
        <h3>{item["Nombre"]}</h3>
        <div className="rating-display">
          <span className="rating-stars">★ {rating.toFixed(1)}</span>
          <span className="rating-count">({item.reviewCount})</span>
        </div>
      </div>

      {/* Información: ubicación, teléfono, especialidad, dirección */}
      <div className="card-body">
        <div className="card-info-item">
          <span className="card-info-label">Municipio:</span>
          {item["Municipio"]}
        </div>

        <div className="card-info-item">
          <span className="card-info-label">Teléfono:</span>
          <a href={`tel:${item["Teléfono"]}`} style={{ color: 'inherit', textDecoration: 'none' }}>
            {item["Teléfono"]}
          </a>
        </div>

        {item["Especialidad"] && (
          <div className="card-info-item">
            <span className="card-info-label">Especialidad:</span>
            {item["Especialidad"]}
          </div>
        )}

        <div className="card-info-item" style={{ marginTop: '0.8rem', fontSize: '0.85rem', color: '#94a3b8' }}>
          <span className="card-info-label">Dirección:</span>
          <div>{item["Dirección"]}</div>
        </div>
      </div>

      {/* Botones de acciones */}
      <div className="card-actions">
        <button className="btn btn-primary" onClick={() => onReserve(item)}>
          Reservar
        </button>
        <button className="btn btn-secondary" onClick={() => onRate(item)}>
          Valorar
        </button>
        <button className="btn btn-secondary" onClick={buscarEnMapa} style={{ gridColumn: '1 / -1' }}>
          Ver en Mapa
        </button>
      </div>
    </div>
  );
};

export default Card;