export default function Contact() {
  return (
    <section className="contacto" id="contacto">
      <div className="container">
        <h2 className="section-title">Contáctanos</h2>
        <div className="contacto-wrapper">
          <form
            onSubmit={(event) => {
              event.preventDefault()
              alert(
                'El formulario aún no está conectado. Tu mensaje no se envió.',
              )
            }}
            className="contacto-form"
            id="contactForm"
          >
            <div className="form-group">
              <label htmlFor="nombre">Nombre completo</label>
              <input type="text" id="nombre" placeholder="Tu nombre" required />
            </div>
            <div className="form-group">
              <label htmlFor="email">Correo electrónico</label>
              <input
                type="email"
                id="email"
                placeholder="tucorreo@ejemplo.com"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="mensaje">Mensaje</label>
              <textarea
                id="mensaje"
                rows="4"
                placeholder="Cuéntanos qué necesitas..."
                required
              ></textarea>
            </div>
            <button type="submit" className="btn-primary">
              Enviar mensaje
            </button>
          </form>
          <div className="contacto-info">
            <h3>Información de contacto</h3>
            <p>
              <i className="fas fa-map-pin"></i> Av. Principal 1234, Ciudad
            </p>
            <p>
              <i className="fas fa-phone"></i> +56 9 1234 5678
            </p>
            <p>
              <i className="fas fa-envelope"></i> contacto@casaevo.cl
            </p>
            <div className="redes">
              <a href="#">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="#">
                <i className="fab fa-pinterest-p"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
