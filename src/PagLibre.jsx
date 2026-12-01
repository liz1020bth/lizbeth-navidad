function PagLibre() {
  return (
    <div className="container mt-3">
      <h2>Portal Navideño — Villancicos y Tradiciones</h2>
      <p>
        Ccomparte villancicos clásicos, recetas de
        chocolate caliente y buenos deseos para el año nuevo.
      </p>

      <div className="row row-cols-1 row-cols-md-2 g-4 mt-2">
        <div className="col">
          <div className="card h-100">
            <img
              src="https://images.unsplash.com/photo-1512389142860-9c449e58a543?w=600"
              className="card-img-top"
              style={{ height: '180px', objectFit: 'cover' }}
              alt="Villancicos y reunión navideña"
            />
            <div className="card-body">
              <h4 className="card-title">Villancicos Clásicos</h4>
              <p className="card-text">
                Canciones tradicionales como Noche de Paz y Campana sobre Campana
                acompañan las reuniones familiares y llenan la casa de espíritu
                navideño.
              </p>
            </div>
          </div>
        </div>

        <div className="col">
          <div className="card h-100">
            <img
              src="https://images.unsplash.com/photo-1543589077-47d81606c1bf?w=600"
              className="card-img-top"
              style={{ height: '180px', objectFit: 'cover' }}
              alt="Chocolate caliente navideño"
            />
            <div className="card-body">
              <h4 className="card-title">Chocolate Caliente</h4>
              <p className="card-text">
                Preparado con leche, chocolate o cacao, canela y un toque de
                clavo de olor, ideal para compartir en las tardes frías junto
                con panetón o masitas.
              </p>
            </div>
          </div>
        </div>

        <div className="col">
          <div className="card h-100">
            <img
              src="https://images.unsplash.com/photo-1513297887119-d46091b24bfa?w=600"
              className="card-img-top"
              style={{ height: '180px', objectFit: 'cover' }}
              alt="Tradiciones en familia"
            />
            <div className="card-body">
              <h4 className="card-title">Tradiciones en Familia</h4>
              <p className="card-text">
                Armar el árbol, encender luces y preparar la mesa juntos fortalece
                los lazos y crea recuerdos que se mantienen cada año.
              </p>
            </div>
          </div>
        </div>

        <div className="col">
          <div className="card h-100">
            <img
              src="/luces.jpg"
              className="card-img-top"
              style={{ height: '180px', objectFit: 'cover' }}
              alt="Buenos deseos de año nuevo"
            />
            <div className="card-body">
              <h4 className="card-title">Buenos Deseos</h4>
              <p className="card-text">
                Que la Navidad traiga paz y unión a tu hogar, y que el nuevo año
                llegue con salud, alegría y metas cumplidas.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PagLibre;