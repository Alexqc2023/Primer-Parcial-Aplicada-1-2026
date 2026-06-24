import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createVisitante } from "../services/VisitanteService";

function NuevaPersona() {
  const [nombre, setNombre] = useState("");

  const [cedula, setCedula] = useState("");

  const [telefono, setTelefono] = useState("");

  const [correo, setCorreo] = useState("");

  const [motivoVisita, setMotivoVisita] = useState("");
  
  const [fechaVisita, setFechaVisita] = useState("");
  
  const navigate = useNavigate();

  const guardar = async (e) => {
    e.preventDefault();
    
    const nuevoVisitante = {
      nombre: nombre,
      cedula: cedula,
      telefono: telefono,
      correo: correo,
      motivo_visita: motivoVisita,
      fecha_visita: fechaVisita
    };

    const { error } = await createVisitante(nuevoVisitante);

    if (error) {
      alert("Error al guardar en Supabase: " + error.message);
    } else {
      alert("Visitante agregado exitosamente");
      navigate("/personas");
    }
  };

  return (
    <>
      <h2>
        Registrar Nuevo Visitante
        </h2>
      <form onSubmit={guardar} className="card p-4 mt-3 shadow-sm">
        <div className="row">
          <div className="col-md-6 mb-3">
            <label className="form-label">
              Nombre Completo
              </label>
            <input required className="form-control" value={nombre} onChange={(e) => setNombre(e.target.value)} />
          </div>
          <div className="col-md-6 mb-3">
            <label className="form-label">
              Cedula</label>
            <input required className="form-control" value={cedula} onChange={(e) => setCedula(e.target.value)} />
          </div>
          <div className="col-md-6 mb-3">
            <label className="form-label">
              Telefono
              </label>
            <input required className="form-control" value={telefono} onChange={(e) => setTelefono(e.target.value)} />
          </div>
          <div className="col-md-6 mb-3">
            <label className="form-label">
              Correo Electronico
              </label>
            <input type="email" className="form-control" value={correo} onChange={(e) => setCorreo(e.target.value)} />
          </div>
          <div className="col-md-6 mb-3">
            <label className="form-label">
              Fecha de Visita
              </label>
            <input required type="date" className="form-control" value={fechaVisita} onChange={(e) => setFechaVisita(e.target.value)} />
          </div>
          <div className="col-md-12 mb-3">
            <label className="form-label">
              Motivo de Visita
              </label>
            <textarea required className="form-control" value={motivoVisita} onChange={(e) => setMotivoVisita(e.target.value)} rows="2" />
          </div>
        </div>
        <button className="btn btn-primary" type="submit">
          Guardar Visitante</button>
      </form>
    </>
  );
}

export default NuevaPersona;