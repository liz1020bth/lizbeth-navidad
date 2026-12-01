function PagCarrusel() {
  return (
    <div>
      <h2>Portal Navideño — Carrusel</h2>
      <div
        id="carouselExampleAutoplaying"
        className="carousel slide mt-3"
        data-bs-ride="carousel"
      >
        <div className="carousel-inner">
          <div className="carousel-item active">
            <img
              src="/nac.webp"
              className="d-block w-100 rounded-5"
              style={{ height: '600px', objectFit: 'cover' }}
              alt="Nacimiento"
            />
          </div>
          <div className="carousel-item">
            <img
              src="/esferas.jpg"
              className="d-block w-100 rounded-10"
              style={{ height: '600px', objectFit: 'cover' }}
              alt="Esferas navideñas"
            />
          </div>
          <div className="carousel-item">
            <img
              src="/regalos.jpg"
              className="d-block w-100 rounded-5"
              style={{ height: '600px', objectFit: 'cover' }}
              alt="Regalos navideños"
            />
          </div>
          <div className="carousel-item">
            <img
              src="/arbol.jpg"
              className="d-block w-100 rounded-5"
              style={{ height: '600px', objectFit: 'cover' }}
              alt="Regalos navideños"
            />
          </div>
        </div>

        <div className="d-flex justify-content-between align-items-center mt-2">
          <div className="carousel-indicators position-static m-0">
            <button
              type="button"
              data-bs-target="#carouselExampleAutoplaying"
              data-bs-slide-to="0"
              className="active"
              aria-current="true"
              aria-label="Slide 1"
            ></button>
            <button
              type="button"
              data-bs-target="#carouselExampleAutoplaying"
              data-bs-slide-to="1"
              aria-label="Slide 2"
            ></button>
            <button
              type="button"
              data-bs-target="#carouselExampleAutoplaying"
              data-bs-slide-to="2"
              aria-label="Slide 3"
            ></button>
          </div>
          <div>
            <button
              className="btn btn-sm btn-outline-secondary me-1"
              type="button"
              data-bs-target="#carouselExampleAutoplaying"
              data-bs-slide="prev"
            >
              <span className="carousel-control-prev-icon" aria-hidden="true"></span>
              <span className="visually-hidden">Previous</span>
            </button>
            <button
              className="btn btn-sm btn-outline-secondary"
              type="button"
              data-bs-target="#carouselExampleAutoplaying"
              data-bs-slide="next"
            >
              <span className="carousel-control-next-icon" aria-hidden="true"></span>
              <span className="visually-hidden">Next</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PagCarrusel;