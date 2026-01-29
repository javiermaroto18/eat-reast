import React from 'react';

const Filters = ({ filters, onFilterChange, municipios }) => {
  return (
    <div className="filters-vertical">
      <h3 style={{ marginTop: 0, marginBottom: '1rem' }}>Filtros</h3>

      {/* BUSCAR por nombre */}
      <div className="filter-group">
        <label>Nombre</label>
        <input
          type="text"
          placeholder="Ej: Hotel Real..."
          value={filters.search}
          onChange={(e) => onFilterChange('search', e.target.value)}
        />
      </div>

      {/* SELECCIONAR municipio */}
      <div className="filter-group">
        <label>Municipio</label>
        <select
          value={filters.municipio}
          onChange={(e) => onFilterChange('municipio', e.target.value)}
        >
          <option value="">Todos los municipios</option>
          {municipios.map((municipio, indice) => (
            <option key={indice} value={municipio}>
              {municipio}
            </option>
          ))}
        </select>
      </div>

      {/* FILTRAR por valoración mínima */}
      <div className="filter-group">
        <label>Valoración mínima</label>
        <select
          value={filters.rating}
          onChange={(e) => onFilterChange('rating', e.target.value)}
        >
          <option value="0">Cualquier puntuación</option>
          <option value="3">3+ Estrellas</option>
          <option value="4">4+ Estrellas</option>
          <option value="4.5">4.5+ Estrellas</option>
        </select>
      </div>

      {/* ORDENAR por */}
      <div className="filter-group">
        <label>Ordenar por</label>
        <select
          value={filters.sort}
          onChange={(e) => onFilterChange('sort', e.target.value)}
        >
          <option value="name">Nombre (A-Z)</option>
          <option value="rating">Mejor valorados</option>
          <option value="municipio">Municipio</option>
        </select>
      </div>

      {/* LIMPIAR filtros */}
      <button
        className="btn btn-secondary"
        onClick={() => onFilterChange('reset', null)}
        style={{ marginTop: '1rem' }}
      >
        Limpiar filtros
      </button>
    </div>
  );
};

export default Filters;