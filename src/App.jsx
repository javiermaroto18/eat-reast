import React, { useState, useEffect } from 'react';
import './App.css';
import Card from './components/Card';
import Filters from './components/Filters';
import ReservaModal from './components/ReservaModal';
import ValoracionModal from './components/ValoracionModal';
import Notification from './components/Notification';

// Imágenes del carrusel para hoteles
const HERO_IMAGES_HOTEL = [
  'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2070',
  'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?q=80&w=2070',
  'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=2070'
];

// Imágenes del carrusel para restaurantes
const HERO_IMAGES_REST = [
  'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070',
  'https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=2070',
  'https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1974'
];

function App() {
  // VISTA
  const [view, setView] = useState('landing');

  // DATOS
  const [hoteles, setHoteles] = useState([]);
  const [restaurantes, setRestaurantes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [reservas, setReservas] = useState([]);
  const [valoraciones, setValoraciones] = useState({});

  // INTERFAZ
  const [visibleItems, setVisibleItems] = useState(9);
  const [filters, setFilters] = useState({
    search: '',
    municipio: '',
    rating: '0',
    sort: 'name'
  });
  const [selectedItem, setSelectedItem] = useState(null);
  const [modalType, setModalType] = useState(null);
  const [notification, setNotification] = useState(null);
  const [heroIndex, setHeroIndex] = useState(0);

  // CARGAR DATOS DE LOCAL STORAGE al iniciar
  useEffect(() => {
    const reservasGuardadas = localStorage.getItem('eatRest_reservas');
    const valoracionesGuardadas = localStorage.getItem('eatRest_valoraciones');

    if (reservasGuardadas) setReservas(JSON.parse(reservasGuardadas));
    if (valoracionesGuardadas) setValoraciones(JSON.parse(valoracionesGuardadas));
  }, []);

  // GUARDAR RESERVAS EN STORAGE cuando cambien
  useEffect(() => {
    localStorage.setItem('eatRest_reservas', JSON.stringify(reservas));
  }, [reservas]);

  // GUARDAR VALORACIONES EN STORAGE cuando cambien
  useEffect(() => {
    localStorage.setItem('eatRest_valoraciones', JSON.stringify(valoraciones));
  }, [valoraciones]);

  // CARGAR DATOS DE LAS APIS
  useEffect(() => {
    fetch('https://nexo.carm.es/nexo/archivos/recursos/opendata/json/Hoteles.json')
      .then(respuesta => respuesta.json())
      .then(datos => setHoteles(datos))
      .catch(() => mostrarNotificacion('Error al cargar hoteles', 'error'))
      .finally(() => setLoading(false));

    fetch('https://nexo.carm.es/nexo/archivos/recursos/opendata/json/Restaurantes.json')
      .then(respuesta => respuesta.json())
      .then(datos => setRestaurantes(datos))
      .catch(() => mostrarNotificacion('Error al cargar restaurantes', 'error'));
  }, []);

  // ANIMAR CARRUSEL cada 1.8 segundos
  useEffect(() => {
    if (view === 'landing' || view === 'reservas') return;

    const intervalo = setInterval(() => {
      setHeroIndex(previo => (previo + 1) % 3);
    }, 2200);

    return () => clearInterval(intervalo);
  }, [view]);

  // CAMBIAR VISTA
  function cambiarVista(vistaNueva) {
    setView(vistaNueva);
    setHeroIndex(0);
    setFilters({ search: '', municipio: '', rating: '0', sort: 'name' });
    setVisibleItems(9);
    window.scrollTo(0, 0);
  }

  // MOSTRAR NOTIFICACION
  function mostrarNotificacion(mensaje, tipo) {
    setNotification({ message: mensaje, type: tipo });
  }

  // PROCESAR ITEMS - filtrar y ordenar
  function obtenerItemsProcesados() {
    if (view === 'landing' || view === 'reservas') return [];

    const items = view === 'hoteles' ? hoteles : restaurantes;
    let resultado = [];

    // Agregar rating
    for (let item of items) {
      const id = `${item["Nombre"]}-${item["Municipio"]}`;
      const valoracionGuardada = valoraciones[id];
      const rating = valoracionGuardada ? valoracionGuardada.rating : (item["Nombre"].length % 2 + 3);

      resultado.push({
        ...item,
        computedRating: rating,
        reviewCount: valoracionGuardada ? valoracionGuardada.count : 0
      });
    }
 
    // Filtrar solo elementos con foto
    resultado = resultado.filter(item => item["Foto 1"]);

    // Filtrar por búsqueda
    if (filters.search) {
      resultado = resultado.filter(item =>
        item["Nombre"].toLowerCase().includes(filters.search.toLowerCase())
      );
    }

    // Filtrar por municipio
    if (filters.municipio) {
      resultado = resultado.filter(item => item["Municipio"] === filters.municipio);
    }

    // Filtrar por rating
    if (filters.rating) {
      resultado = resultado.filter(item => item.computedRating >= parseFloat(filters.rating));
    }

    // Ordenar
    if (filters.sort === 'rating') {
      resultado.sort((a, b) => b.computedRating - a.computedRating);
    } else if (filters.sort === 'municipio') {
      resultado.sort((a, b) => a["Municipio"].localeCompare(b["Municipio"]));
    } else {
      resultado.sort((a, b) => a["Nombre"].localeCompare(b["Nombre"]));
    }

    return resultado;
  }

  // PREPARAR DATOS para mostrar
  const itemsMostrados = obtenerItemsProcesados();
  const itemsPaginados = itemsMostrados.slice(0, visibleItems);

  const municipiosActuales = [];
  const datosParaMunicipios = view === 'hoteles' ? hoteles : restaurantes;
  for (let item of datosParaMunicipios) {
    if (!municipiosActuales.includes(item["Municipio"])) {
      municipiosActuales.push(item["Municipio"]);
    }
  }
  municipiosActuales.sort();

  const imagenesHero = view === 'hoteles' ? HERO_IMAGES_HOTEL : HERO_IMAGES_REST;

  // GUARDAR NUEVA RESERVA
  function confirmarReserva(item, datosFormulario) {
    const nuevaReserva = {
      id: Date.now(),
      establecimiento: item["Nombre"],
      tipo: view === 'hoteles' ? 'Hotel' : 'Restaurante',
      nombre: datosFormulario.nombre,
      email: datosFormulario.email,
      telefono: datosFormulario.telefono,
      fecha: datosFormulario.fecha,
      personas: datosFormulario.personas,
      comentarios: datosFormulario.comentarios,
      fecha_creacion: new Date().toLocaleDateString()
    };

    setReservas([nuevaReserva, ...reservas]);
    setModalType(null);
    mostrarNotificacion('Reserva guardada correctamente', 'success');
  }

  // CANCELAR RESERVA
  function cancelarReserva(idReserva) {
    const nuevasReservas = reservas.filter(reserva => reserva.id !== idReserva);
    setReservas(nuevasReservas);
    mostrarNotificacion('Reserva cancelada', 'info');
  }

  // GUARDAR NUEVA VALORACION
  function confirmarValoracion(item, datoValoracion) {
    const id = `${item["Nombre"]}-${item["Municipio"]}`;
    const valoracionAnterior = valoraciones[id];

    let nuevoTotal = datoValoracion.rating;
    let nuevaCount = 1;
    let nuevoRating = datoValoracion.rating;
    let nuevoComments = [{ nombre: datoValoracion.nombre, rating: datoValoracion.rating, comentario: datoValoracion.comentario, date: new Date().toLocaleDateString() }];

    if (valoracionAnterior) {
      nuevoTotal = valoracionAnterior.total + datoValoracion.rating;
      nuevaCount = valoracionAnterior.count + 1;
      nuevoRating = nuevoTotal / nuevaCount;
      nuevoComments = [...valoracionAnterior.comments, { nombre: datoValoracion.nombre, rating: datoValoracion.rating, comentario: datoValoracion.comentario, date: new Date().toLocaleDateString() }];
    }

    const nuevasValoraciones = {
      ...valoraciones,
      [id]: {
        total: nuevoTotal,
        count: nuevaCount,
        rating: nuevoRating,
        comments: nuevoComments
      }
    };

    setValoraciones(nuevasValoraciones);
    setModalType(null);
    mostrarNotificacion('Valoracion guardada correctamente', 'success');
  }

  // PANTALLA LANDING
  if (view === 'landing') {
    return (
      <div className="landing-page">
        <div className="landing-content">
          <h1>Eat & Rest Murcia</h1>
          <p>Descubre los mejores alojamientos y restaurantes de la Región de Murcia</p>
          <div className="landing-buttons">
            <button
              className="btn-big hoteles"
              onClick={() => cambiarVista('hoteles')}
            >
              Alojamiento
            </button>
            <button
              className="btn-big restaurantes"
              onClick={() => cambiarVista('restaurantes')}
            >
              Restaurantes
            </button>
          </div>
        </div>
      </div>
    );
  }

  // PANTALLA PRINCIPAL (Hoteles, restaurantes o reservas)
  return (
    <div className="app">
      {/* NOTIFICACIONES emergentes */}
      {notification && (
        <Notification
          message={notification.message}
          type={notification.type}
          onClose={() => setNotification(null)}
        />
      )}

      {/* BARRA DE NAVEGACION fija en la parte superior */}
      <nav className="navbar">
        <div className="navbar-brand" onClick={() => cambiarVista('landing')}>
          Eat & Rest
        </div>
        <div className="navbar-links">
          <button
            className={`nav-link ${view === 'hoteles' ? 'active' : ''}`}
            onClick={() => cambiarVista('hoteles')}
          >
            Alojamiento
          </button>
          <button
            className={`nav-link ${view === 'restaurantes' ? 'active' : ''}`}
            onClick={() => cambiarVista('restaurantes')}
          >
            Restaurantes
          </button>
          <button
            className={`nav-link ${view === 'reservas' ? 'active' : ''}`}
            onClick={() => cambiarVista('reservas')}
          >
            Mis Reservas
          </button>
        </div>
      </nav>

      {/* CARRUSEL DE IMAGENES (solo si estamos viendo hoteles o restaurantes) */}
      {view !== 'reservas' && (
        <div className="hero-carousel">
          {imagenesHero.map((imagen, indice) => (
            <img
              key={indice}
              src={imagen}
              className={`carousel-img ${indice === heroIndex ? 'active' : ''}`}
              alt="Carrusel"
            />
          ))}
          <div className="carousel-overlay">
            <h2>
              {view === 'hoteles'
                ? 'Encuentra tu descanso ideal'
                : 'Sabores de la Región'}
            </h2>
          </div>
        </div>
      )}

      {/* CONTENIDO PRINCIPAL */}
      <div className="main-container">
        {view === 'reservas' ? (
          // SECCION RESERVAS
          <div className="reservas-container">
            <h2 style={{ marginTop: 0 }}>Mis Reservas</h2>

            {reservas.length === 0 ? (
              <p>No tienes reservas registradas</p>
            ) : (
              reservas.map(reserva => (
                <div key={reserva.id} className="reserva-card">
                  <div className="reserva-card-header">
                    <h3>{reserva.establecimiento}</h3>
                    <span className="reserva-card-type">{reserva.tipo}</span>
                  </div>

                  <div className="reserva-card-body">
                    <div className="reserva-info">
                      <span className="reserva-label">Fecha:</span>
                      <span>{reserva.fecha}</span>
                    </div>
                    <div className="reserva-info">
                      <span className="reserva-label">Nombre:</span>
                      <span>{reserva.nombre}</span>
                    </div>
                    <div className="reserva-info">
                      <span className="reserva-label">Personas:</span>
                      <span>{reserva.personas}</span>
                    </div>
                    <div className="reserva-info">
                      <span className="reserva-label">Teléfono:</span>
                      <span>{reserva.telefono}</span>
                    </div>
                  </div>

                  <div className="reserva-card-footer">
                    <small>Reserva realizada: {reserva.fecha_creacion}</small>
                    <button
                      className="btn btn-danger"
                      onClick={() => cancelarReserva(reserva.id)}
                    >
                      Cancelar reserva
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        ) : (
          // SECCION LISTADO con sidebar + grid
          <>
            <aside className="sidebar">
              <Filters
                filters={filters}
                onFilterChange={(clave, valor) => {
                  if (clave === 'reset') {
                    setFilters({
                      search: '',
                      municipio: '',
                      rating: '0',
                      sort: 'name'
                    });
                  } else {
                    setFilters({ ...filters, [clave]: valor });
                  }
                  setVisibleItems(9);
                }}
                municipios={municipiosActuales}
              />
            </aside>

            <main className="content">
              <p className="results-info">
                Mostrando {itemsMostrados.length} resultados
              </p>

              <div className="results-grid">
                {itemsPaginados.map((item, indice) => (
                  <Card
                    key={indice}
                    item={item}
                    type={view === 'hoteles' ? 'hotel' : 'restaurante'}
                    onReserve={() => {
                      setSelectedItem(item);
                      setModalType('reserva');
                    }}
                    onRate={() => {
                      setSelectedItem(item);
                      setModalType('valoracion');
                    }}
                  />
                ))}
              </div>

              {visibleItems < itemsMostrados.length && (
                <button
                  className="btn-load-more"
                  onClick={() => setVisibleItems(previo => previo + 9)}
                >
                  Cargar más resultados
                </button>
              )}
            </main>
          </>
        )}
      </div>

      {/* MODALES */}
      {modalType === 'reserva' && (
        <ReservaModal
          item={selectedItem}
          type={view === 'hoteles' ? 'hotel' : 'restaurante'}
          onClose={() => setModalType(null)}
          onConfirm={confirmarReserva}
        />
      )}

      {modalType === 'valoracion' && (
        <ValoracionModal
          item={selectedItem}
          onClose={() => setModalType(null)}
          onConfirm={confirmarValoracion}
        />
      )}
    </div>
  );
}

export default App;