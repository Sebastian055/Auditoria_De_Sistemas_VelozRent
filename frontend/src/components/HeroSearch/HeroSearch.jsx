import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';


function HeroSearch() {
  const navigate = useNavigate();
  const [ciudadRecogida, setCiudadRecogida] = useState('');
  const [ciudadDevolucion, setCiudadDevolucion] = useState('');
  const [fechaInicio, setFechaInicio] = useState(null);
  const [fechaFin, setFechaFin] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams({
      ciudad_recogida: ciudadRecogida,
      ciudad_devolucion: ciudadDevolucion,
      fecha_inicio: fechaInicio ? fechaInicio.toISOString().split('T')[0] : '',
      fecha_fin: fechaFin ? fechaFin.toISOString().split('T')[0] : '',
    });
    navigate(`/vehiculos?${params.toString()}`);
  };

  return (
    <div className="search-card">
      <form onSubmit={handleSubmit}>
        <div className="search-grid">

          {/* */}
          <div className="form-group">
            <select
              id="ciudad-recogida"
              className="form-select"
              value={ciudadRecogida}
              onChange={(e) => setCiudadRecogida(e.target.value)}
              placeholder="Ciudad de recogida"
            >
              <option value="">📍 Ciudad de recogida</option>
              <option value="Bogotá">Bogotá</option>
              <option value="Medellín">Medellín</option>
              <option value="Cali">Cali</option>
              <option value="Cartagena">Cartagena</option>
              <option value="Barranquilla">Barranquilla</option>
            </select>
          </div>

          {/* */}
          <div className="form-group">
            <select
              id="ciudad-devolucion"
              className="form-select"
              value={ciudadDevolucion}
              onChange={(e) => setCiudadDevolucion(e.target.value)}
            >
              <option value="">🏁 Ciudad de devolución</option>
              <option value="Bogotá">Bogotá</option>
              <option value="Medellín">Medellín</option>
              <option value="Cali">Cali</option>
              <option value="Cartagena">Cartagena</option>
              <option value="Barranquilla">Barranquilla</option>
            </select>
          </div>

          {/*  */}
          {/*  */}
          <div className="form-group">
            <DatePicker
              selected={fechaInicio}
              onChange={(date) => setFechaInicio(date)}
              placeholderText="📅 Fecha de recogida"
              dateFormat="dd/MM/yyyy"
              minDate={new Date()}

            />
          </div>

          {/*  */}
          {/* */}
          {/* */}
          <div className="form-group">
            <DatePicker
              selected={fechaFin}
              onChange={(date) => setFechaFin(date)}
              placeholderText="📅 Fecha de devolución"
              dateFormat="dd/MM/yyyy"
            />
          </div>
        </div>

        <button
          type="submit"
          className="btn-primary w-full"
          style={{ justifyContent: 'center', padding: '1rem' }}
        >
          🔍 Buscar Vehículos Disponibles
        </button>
      </form>
    </div>
  );
}

export default HeroSearch;
