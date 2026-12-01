import { useState } from 'react';

function PagEstados() {
  const [lucesEncendidas, setLucesEncendidas] = useState(true);
  const [regalos, setRegalos] = useState(5);

  return (
    <div>
      <h2>Portal Navideño — Componente con Estados</h2>

      <p className="mt-3">
        Estado de las luces:{' '}
        <strong>{lucesEncendidas ? 'Encendidas' : 'Apagadas'}</strong>
      </p>
      <button
        type="button"
        className="btn btn-success me-2"
        onClick={() => setLucesEncendidas(!lucesEncendidas)}
      >
        Alternar luces
      </button>

      <hr />

      <p>
        Regalos listos: <strong>{regalos}</strong>
      </p>
      <button
        type="button"
        className="btn btn-danger me-2"
        onClick={() => setRegalos(regalos + 1)}
      >
        +1 Regalo
      </button>
      <button
        type="button"
        className="btn btn-secondary"
        onClick={() => {
          if (regalos > 0) setRegalos(regalos - 1);
        }}
      >
        -1 Regalo
      </button>
    </div>
  );
}

export default PagEstados;