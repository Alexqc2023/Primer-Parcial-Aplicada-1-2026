import { useState, useEffect } from "react";
import { getVisitantes, deleteVisitante } from "../services/visitanteService";

function Personas() {
  const [visitantes, setVisitantes] = useState([]);
  const [busqueda, setBusqueda] = useState("");

  const cargarVisitantes = async () => {
    const { data, error } = await getVisitantes();
    if (!error && data) {
      setVisitantes(data);
    }
  };

  useEffect(() => {
    cargarVisitantes();
  }, []);

  const eliminar = async (id) => {
    if (window.confirm("¿Estás seguro de que deseas eliminar este registro?")) {
      const { error } = await deleteVisitante(id);
      if (!error) {
        cargarVisitantes(); 
      } else {
        alert("Error al eliminar: " + error.message);
      }
    }
  };

  
  const visitantesFiltrados = visitantes.filter((v) =>
    v.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
    v.cedula.includes(busqueda)
  );

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>Listado de Visitantes</h2>
        <input
          type="text"
          className="form-control w-25"
          placeholder="Buscar por nombre o cedula..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />
      </div>

      <div className="table-responsive shadow-sm">
        <table className="table table-striped table-hover align-middle">
          <thead className="table-dark">
            <tr>
              <th>Nombre</th>
              <th>Cedula</th>
              <th>Telefono</th>
              <th>Motivo</th>
              <th>Fecha</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {visitantesFiltrados.length > 0 ? (
              visitantesFiltrados.map((v) => (
                <tr key={v.id}>
                  <td>{v.nombre}</td>
                  <td>{v.cedula}</td>
                  <td>{v.telefono}</td>
                  <td>{v.motivo_visita}</td>
                  <td>{v.fecha_visita}</td>
                  <td>
                    <button className="btn btn-danger btn-sm" onClick={() => eliminar(v.id)}>
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="text-center">No hay registros encontrados.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default Personas;