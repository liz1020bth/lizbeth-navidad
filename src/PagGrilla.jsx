function PagGrilla() {
  const imagenes = [
    {
      url: '/navd.jpg',
      alt: 'Árbol de Navidad',
    },
    {
      url: '/crhrist.jpg',
      alt: 'Adornos rojos',
    },
    {
      url: '/regalistos.jpg',
      alt: 'Regalos bajo el árbol',
    },
    {
      url: 'https://images.unsplash.com/photo-1576919228236-a097c32a5cd4?w=400',
      alt: 'Luces festivas',
    },
    {
      url: 'https://images.unsplash.com/photo-1543589077-47d81606c1bf?w=400',
      alt: 'Decoración de temporada',
    },
    {
      url: 'https://images.unsplash.com/photo-1607083206869-4c7672e72a8a?w=400',
      alt: 'Celebración navideña',
    },
  ];

  return (
    <div>
      <h2>Portal Navideño — Grilla de Imágenes</h2>
      <div className="row g-3 mt-2">
        {imagenes.map((img, indice) => (
          <div className="col-4" key={indice}>
            <img
              src={img.url}
              alt={img.alt}
              className="img-fluid rounded"
              style={{ height: '130px', width: '100%', objectFit: 'cover' }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default PagGrilla;