function TarjetaNavidena({ titulo, texto }) {
  return (
    <div className="card" style={{ maxWidth: '320px' }}>
      <div className="card-body">
        <h4 className="card-title">{titulo}</h4>
        <p className="card-text">{texto}</p>
      </div>
    </div>
  );
}

export default TarjetaNavidena;