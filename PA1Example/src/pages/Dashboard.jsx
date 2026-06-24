import { useState, useEffect } from "react";
import { getVisitantes } from "../services/VisitanteService";

function Dashboard() {
  const [visitantes, setVisitantes] = useState([]);

  useEffect(() => {
    const cargarDatos = async () => {
      const { data, error } = await getVisitantes();
      if (!error && data) {
        setVisitantes(data);
      }
    };
    cargarDatos();
  }, []);

  
  const totalVisitantes = visitantes.length;

 
  const hoy = new Date().toISOString().split('T')[0]; 
  const registradosHoy = visitantes.filter(v => v.fecha_visita === hoy).length;

  
  const calcularMotivoFrecuente = () => {
    if (visitantes.length === 0) return "n/a";
    const conteo = {};
    visitantes.forEach(v => {
      conteo[v.motivo_visita] = (conteo[v.motivo_visita] || 0) + 1;
    });
    return Object.keys(conteo).reduce((a, b) => conteo[a] > conteo[b] ? a : b);
  };

  return (
    <>
      <h2 className="mb-4">
        Dashboard Estadistico
        </h2>

      <div className="row">
        <div className="col-md-4 mb-3">
          <div className="card bg-primary text-white text-center p-3 shadow-sm">
            <h5>
              Total Visitantes</h5>
            <h2>{totalVisitantes}</h2>
          </div>
        </div>

        <div className="col-md-4 mb-3">
          <div className="card bg-success text-white text-center p-3 shadow-sm">
            <h5>
              Registrados Hoy
              </h5>
            <h2>{registradosHoy}</h2>
          </div>
        </div>

        <div className="col-md-4 mb-3">
          <div className="card bg-warning text-dark text-center p-3 shadow-sm">
            <h5>
              Motivo Mas Frecuente
              </h5>
            <h4>{calcularMotivoFrecuente()}</h4>
          </div>
        </div>
      </div>
    </>
  );
}

export default Dashboard;