import React from 'react'

const Home = () => {
  return (
    <main className="home">
      <section className="hero">
        <div className="hero-text">
          <h1>Ciberseguridad y Sistemas Operativos</h1>
          <p>
            Explorá el fascinante mundo de los ataques informáticos, la
            protección de sistemas y la inteligencia artificial aplicada a la
            seguridad digital.
          </p>
        </div>
      </section>

      <section className="cards">
        <div className="card">
          <h2>Aprendé sobre ataques</h2>
          <p>
            Descubrí cómo funcionan los ciberataques más comunes y cómo
            protegerte de ellos.
          </p>
        </div>
        <div className="card">
          <h2>Asistente IA</h2>
          <p>
            Consultá al chatbot para entender procesos, comandos o conceptos de
            sistemas operativos.
          </p>
        </div>
        <div className="card">
          <h2>Proyectos Educativos</h2>
          <p>
            Desarrollamos esta página como parte del trabajo práctico final de
            Aplicaciones 6to.
          </p>
        </div>
      </section>
    </main>
  )
}

export default Home
