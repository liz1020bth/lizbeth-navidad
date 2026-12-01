import TarjetaNavidena from './TarjetaNavidena.jsx';

function PagInicio() {
  return (
    <div>
      <h2>Bienvenida a Portal Navideño</h2>
      <p>
        Celebra estas fiestas con luces, villancicos y alegría en familia.
      </p>

      <div className="d-flex flex-wrap gap-3 mt-3">
        <TarjetaNavidena
          titulo="El Árbol Navideño"
          texto="Las luces y esferas llenan de calidez y esperanza cada hogar."
        />

         <TarjetaNavidena
          titulo="Compartir en Nochebuena"
          texto="Un momento especial para agradecer, abrazar y disfrutar juntos."
        />


        <section className="card" style={{ maxWidth: "320px" }}>
          <img
            src="/santa.jpg"
            className="card-img-top"
            alt="Árbol navideño iluminado"
          />
          <div className="card-body">
            <h4 className="card-title">El Árbol Navideño</h4>
            <p className="card-text">
              Las luces cálidas, esferas y adornos llenan el hogar de unión y esperanza.
            </p>
            <a href="#" className="btn btn-primary">
              Ver más
            </a>
          </div>
        </section>


        <section className="card" style={{ maxWidth: "320px" }}>
          <img
            src="/cantos.jpg"
            className="card-img-top"
            alt="Decoración navideña"
          />
          <div className="card-body">
            <h4 className="card-title">Espíritu Navideño</h4>
            <p className="card-text">
              Celebra estas fiestas con luces, villancicos y alegría en familia.
            </p>
            <a href="#" className="btn btn-primary">
              Ver más
            </a>
          </div>
        </section>
        
      </div>
    </div>
  );
}

export default PagInicio;