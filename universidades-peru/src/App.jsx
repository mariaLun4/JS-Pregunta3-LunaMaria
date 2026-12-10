
import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [universidades, setUniversidades] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  // Consultar la API
  
useEffect(() => {
  const obtenerUniversidades = async () => {
    try {
      setCargando(true);
      setError("");

      const respuesta = await fetch(
        "http://universities.hipolabs.com/search?country=Peru"
      );

      if (!respuesta.ok) {
        throw new Error(`Error HTTP: ${respuesta.status}`);
      }

      const datos = await respuesta.json();

      setUniversidades(datos);

    } catch (err) {
      console.error("Error al consultar la API:", err);
      setError(err.message || "No se pudo conectar con la API.");
    } finally {
      setCargando(false);
    }
  };

  obtenerUniversidades();
}, []);


  // Filtrar universidades por nombre
  const universidadesFiltradas = universidades.filter((uni) =>
    uni.name.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <div className="contenedor">
      <header>
        <h1>Universidades del Perú</h1>
        <p>Explora las universidades del territorio peruano</p>
      </header>

      <main>
        <input
          type="text"
          placeholder="Buscar universidad..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />

        {cargando && (
          <p className="mensaje">Cargando universidades...</p>
        )}

        {error && (
          <p className="error">{error}</p>
        )}

        {!cargando && !error && (
          <>
            <p className="contador">
              Se encontraron {universidadesFiltradas.length} universidades
            </p>

            {universidadesFiltradas.length === 0 ? (
              <p className="mensaje">
                No se encontraron universidades.
              </p>
            ) : (
              <div className="lista">
                {universidadesFiltradas.map((uni, index) => (
                  <div className="tarjeta" key={uni.name + index}>
                    <h3>{uni.name}</h3>

                    <p><strong>País:</strong> {uni.country}</p>

                    <p>
                      <strong>Dominio:</strong>{" "}
                      {uni.domains.join(", ")}
                    </p>

                    <a
                      href={uni.web_pages[0]}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Visitar página web →
                    </a>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}

export default App;
