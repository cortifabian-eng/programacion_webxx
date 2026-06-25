import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const API_URL = 'http://localhost:8080';

const CATEGORIAS = [
  { valor: 'todos', label: 'Todos' },
  { valor: 'Notebook', label: 'Notebooks' },
  { valor: 'Celular', label: 'Celulares' },
  { valor: 'Auricular', label: 'Auriculares' },
  { valor: 'Monitor', label: 'Monitores' },
  { valor: 'PCEscritorio', label: 'PCs' },
  { valor: 'Teclado', label: 'Teclados' },
];

function Productos() {
  const navigate = useNavigate();
  const [productos, setProductos] = useState([]);
  const [filtro, setFiltro] = useState('todos');
  const [cargando, setCargando] = useState(true);
  const [carruselIndex, setCarruselIndex] = useState(0);

  useEffect(() => {
    async function cargar() {
      try {
        const res = await fetch(`${API_URL}/productos`);
        if (!res.ok) throw new Error(`Error: ${res.status}`);
        const data = await res.json();
        setProductos(data);
      } catch (e) {
        console.error('Error cargando productos:', e);
      } finally {
        setCargando(false);
      }
    }
    cargar();
  }, []);

  const productosFiltrados = filtro === 'todos'
    ? productos
    : productos.filter(p => p.categoria === filtro);

  const imagenesCarrusel = productos.filter(p => p.imagen).slice(0, 5);

  useEffect(() => {
    if (imagenesCarrusel.length === 0) return;
    const timer = setInterval(() => {
      setCarruselIndex(i => (i + 1) % imagenesCarrusel.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [imagenesCarrusel.length]);

  return (
    <main>

      {/* ── Catálogo de productos ── */}
      <section>
        <h2 id="catalogo">Catalogo de productos</h2>

        <div id="filtros">
          {CATEGORIAS.map(cat => (
            <button
              key={cat.valor}
              className={`filtro${filtro === cat.valor ? ' activo' : ''}`}
              data-categoria={cat.valor}
              onClick={() => setFiltro(cat.valor)}
            >
              {cat.label}
            </button>
          ))}
          <button className="filtro" onClick={() => setFiltro('todos')}>
            Limpiar filtros
          </button>
        </div>

        <p id="contador-productos">
          {productosFiltrados.length} producto{productosFiltrados.length !== 1 && 's'}{' '}
          encontrado{productosFiltrados.length !== 1 && 's'}
        </p>

        {cargando ? (
          <p>Cargando productos...</p>
        ) : (
          <div id="productos">
            {productosFiltrados.map(p => (
              <article
                key={p.id}
                className="tarjeta"
                onClick={() => navigate(`/producto/${p.id}`)}
                style={{ cursor: 'pointer' }}
              >
                <img src={p.imagen} alt={p.nombre} />
                <div className="tarjeta-info">
                  <h3>{p.nombre}</h3>
                  <p className="ficha">{p.nombre} — {p.marca}</p>
                  <p>${p.precio?.toLocaleString('es-AR')}</p>
                  <div className="tarjeta-acciones">
                    <button
                      disabled={!p.stock}
                      onClick={e => e.stopPropagation()}
                    >
                      {p.stock > 0 ? 'Agregar al carrito' : 'Sin stock'}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* ── Contacto ── */}
      <section id="contacto">
        <h2>Contacto</h2>
        <p>¿Tenes preguntas? Contáctanos:</p>
        <ul>
          <li>Email: info@techstore.com.ar</li>
          <li>Teléfono: 0800-Techstore</li>
          <li>Dirección: Av. Tecnología 123, Ciudad Tech</li>
        </ul>
      </section>

    </main>
  );
}

export default Productos;