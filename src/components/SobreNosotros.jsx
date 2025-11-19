import React from 'react';

const SobreNosotros = () => {
  return (
    <main className="sobre" style={{ padding: '40px', textAlign: 'center' }}>
      <h1 style={{ color: '#7d3c98' }}>Quiénes Somos</h1>

      <p
        style={{
          maxWidth: '700px',
          margin: '20px auto',
          lineHeight: '1.6',
          fontSize: '17px',
        }}
      >
        Somos estudiantes apasionados por la informática y la ciberseguridad.
        Este proyecto tiene como objetivo informar sobre ataques, sistemas
        operativos y el rol de la inteligencia artificial en la seguridad
        moderna.
      </p>

      <div
        className="team"
        style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '30px',
          flexWrap: 'wrap',
          marginTop: '40px',
        }}
      >
        {/* Integrante 1 */}
        <div
          className="member"
          style={{
            background: '#f9f6fb',
            borderRadius: '12px',
            padding: '20px',
            width: '250px',
            boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
          }}
        >
          <h3 style={{ color: '#7d3c98' }}>Santiago Centurión</h3>
          <p>Desarrollador principal y diseñador de interfaz</p>
        </div>

        {/* Integrante 2 */}
        <div
          className="member"
          style={{
            background: '#f9f6fb',
            borderRadius: '12px',
            padding: '20px',
            width: '250px',
            boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
          }}
        >
          <h3 style={{ color: '#7d3c98' }}>Agustin Balbuena</h3>
          <p>Diseño visual e integracion de IA</p>
        </div>
      </div>
    </main>
  );
};

export default SobreNosotros;
