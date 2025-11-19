import React from 'react'

const ataques = [
  {
    titulo: 'Phishing',
    desc: 'Engaños por correo o sitios falsos para obtener datos personales.',
  },
  {
    titulo: 'Ransomware',
    desc: 'Malware que bloquea archivos y exige un rescate para liberarlos.',
  },
  {
    titulo: 'DDoS',
    desc: 'Ataques que saturan servidores para hacerlos inaccesibles.',
  },
  {
    titulo: 'Ingeniería Social',
    desc: 'Manipulación psicológica para obtener información o acceso.',
  },
  {
    titulo: 'Exploits de Kernel',
    desc: 'Ataques que aprovechan vulnerabilidades del sistema operativo.',
  },
]

const Ataques = () => {
  return (
    <main className="ataques">
      <h1>Tipos de Ataques Informáticos</h1>
      <p>
        Conocé las amenazas más comunes que afectan a los sistemas operativos y
        cómo prevenirlas.
      </p>

      <div className="ataques-grid">
        {ataques.map((a, i) => (
          <div key={i} className="ataque-card">
            <h2>{a.titulo}</h2>
            <p>{a.desc}</p>
          </div>
        ))}
      </div>
    </main>
  )
}

export default Ataques
