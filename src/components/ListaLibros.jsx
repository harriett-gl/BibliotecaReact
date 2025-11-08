import data from '../data/libros.json';
import { useState, useMemo } from 'react';
import '../App.css';

function ListaLibros() {
    const categorias = data.libros.categorias;
    const temasDisponibles = ['Todos', ...categorias.map(cat => cat.nombre)];

    // ESTADOS: uno para el filtro de tema y otro para el término de búsqueda
    const [filtroTema, setFiltroTema] = useState('Todos');
    const [busqueda, setBusqueda] = useState('');

    const librosFiltrados = useMemo(() => {
        const todosLosLibros = categorias.flatMap(cat =>
            cat.libros.map(libro => ({ ...libro, tema: cat.nombre }))
        );

        return todosLosLibros.filter(libro => {
            const coincideTema = filtroTema === 'Todos' || libro.tema === filtroTema;
            const coincideBusqueda = busqueda === '' ||
                libro.titulo.toLowerCase().includes(busqueda.toLowerCase()) ||
                libro.autor.toLowerCase().includes(busqueda.toLowerCase());

            return coincideTema && coincideBusqueda;
        });
    }, [filtroTema, busqueda, categorias]);

    return (
        // Contenedor principal de la página
        <div className="biblioteca-container">
            {/* Header con título y barra de búsqueda */}
            <header className="biblioteca-header">
                <div className="titulo-seccion">
                    <h1>Biblioteca Interactiva</h1>
                    <p>Recursos para aprender desarrollo web</p>
                </div>
                <div className="search-container">
                    {/* Ícono de búsqueda (puedes usar una imagen o un SVG aquí) */}
                    <span className="search-icon">🔍</span>
                    <input
                        type="text"
                        placeholder="Buscar por título o autor..."
                        value={busqueda}
                        onChange={e => setBusqueda(e.target.value)}
                        className="search-input"
                    />
                </div>
            </header>

            <main>
                {/* Filtros por tema con botones */}
                <div className="filtros-container">
                    <h2>Filtrar por tema</h2>
                    <div className="botones-filtro">
                        {temasDisponibles.map((tema) => (
                            <button
                                key={tema}
                                // Añade la clase 'active' si el botón corresponde al filtro seleccionado
                                className={`filtro-btn ${filtroTema === tema ? 'active' : ''}`}
                                onClick={() => setFiltroTema(tema)}
                            >
                                {tema}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Contador de resultados */}
                <p className="contador-resultados">
                    {librosFiltrados.length} {librosFiltrados.length === 1 ? 'libro encontrado' : 'libros encontrados'}
                </p>

                {/* Grid de libros */}
                {librosFiltrados.length > 0 ? (
                    <div className="lista-libros">
                        {librosFiltrados.map((libro, index) => (
                            <div key={index} className={`card-libro topic-${libro.tema.toLowerCase().replace(' ', '-')}`}>
                                <div className="card-header">
                                    <h3>{libro.titulo}</h3>
                                    <p className="autor">por {libro.autor}</p>
                                </div>
                                <div className="card-content">
                                    <p><strong>Nivel:</strong> {libro.nivel}</p>
                                    <p><strong>¿Por qué leerlo?</strong> {libro.porQue}</p>
                                    <span className="badge-tema">{libro.tema}</span>
                                </div>
                                <div className="card-footer">
                                    <a
                                        href={libro.linkCompra}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn-recurso"
                                    >
                                        Ver recurso
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="estado-vacio">
                        <h3>No se encontraron libros</h3>
                        <p>Intenta ajustar tu búsqueda o seleccionar un tema diferente.</p>
                    </div>
                )}
            </main>
        </div>
    );
}

export default ListaLibros;