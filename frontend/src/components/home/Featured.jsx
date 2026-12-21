export default function Featured() {
  return (
    <section className="galeria" id="galeria">
      <div className="container">
        <h2 className="section-title">Nuestros modelos destacados</h2>
        <div className="galeria-grid">
          <div className="galeria-item">
            <img
              src="/assets/img/sillon-cama-astore-ambientado.webp"
              alt="Sillón moderno"
            />
            <h3>Sillón Moderno</h3>
            <p>Diseño escandinavo, tela de lino.</p>
          </div>
          <div className="galeria-item">
            <img
              src="/assets/img/brikka-ambientado.webp"
              alt="Mesa de comedor"
            />
            <h3>Mesa de Comedor</h3>
            <p>Madera de roble macizo, capacidad 6 personas.</p>
          </div>
          <div className="galeria-item">
            <img src="/assets/img/dayton-ambientado.webp" alt="Banco rústico" />
            <h3>Banco Rústico</h3>
            <p>Ideal para entradas o jardines.</p>
          </div>
          <div className="galeria-item">
            <img src="/assets/img/moren-perfil.webp" alt="Estante decorativo" />
            <h3>Estante Decorativo</h3>
            <p>Estructura metálica y madera reciclada.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
