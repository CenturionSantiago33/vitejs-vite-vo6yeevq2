import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from '@google/genai';

const Chatbot = () => {
  const [hola, setHola] = useState('');
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef(null);

  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
  const ai = new GoogleGenAI({ apiKey });

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = { role: 'user', text: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    try {
      const response = await ai.models.generateContentStream({
        model: 'gemini-2.5-flash',
        contents: input,
        config: {
          systemInstruction:
            'Sos un profesor de sistemas operativos dispuesto a ayudar a una persona que necesite algo, sé resumido en pocas líneas, máximo 300 caracteres.',
        },
      });

      let assistantResponse = '';
      for await (const chunk of response) {
        assistantResponse += chunk.text;
        setMessages((prev) => [
          ...prev.filter((m) => m !== userMessage),
          userMessage,
          { role: 'assistant', text: assistantResponse },
        ]);
      }
    } catch (error) {
      console.error('Error al generar respuesta:', error);
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: 'Ocurrió un error al generar la respuesta 😔',
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div
      className="chatbot-container"
      style={{ position: 'fixed', bottom: '20px', right: '20px' }}
    >
      {/* BOTÓN FLOTANTE */}
      <button
        className="chatbot-btn"
        onClick={() => setOpen(!open)}
        style={{
          backgroundColor: '#8e44ad',
          borderRadius: '50%',
          width: '60px',
          height: '60px',
          color: 'white',
          fontSize: '24px',
          border: 'none',
          cursor: 'pointer',
          boxShadow: '0 4px 10px rgba(0,0,0,0.3)',
          transition: 'transform 0.3s ease',
        }}
        onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.1)')}
        onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1.0)')}
      >
        💬
      </button>

      {/* CUADRO DE CHAT */}
      {open && (
        <div
          className="chatbot-box"
          style={{
            position: 'absolute',
            bottom: '80px',
            right: '0',
            width: '340px',
            height: '460px',
            backgroundColor: '#ffffff',
            borderRadius: '15px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            animation: 'fadeIn 0.3s ease',
          }}
        >
          <div
            className="chat-header"
            style={{
              backgroundColor: '#9b59b6',
              color: '#fff',
              padding: '10px',
              fontWeight: 'bold',
              textAlign: 'center',
              letterSpacing: '0.5px',
            }}
          >
            Asistente Gemini 💜
          </div>

          {/* MENSAJES */}
          <div
            className="chat-body"
            style={{
              flex: 1,
              padding: '10px',
              overflowY: 'auto',
              backgroundColor: '#f9f6fb',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            {messages.map((m, i) => (
              <div
                key={i}
                className={`msg ${m.role}`}
                style={{
                  margin: '6px 0',
                  textAlign: m.role === 'user' ? 'right' : 'left',
                  opacity: 0,
                  transform: 'translateY(10px)',
                  animation: 'fadeUp 0.3s ease forwards',
                }}
              >
                <span
                  style={{
                    display: 'inline-block',
                    background: m.role === 'user' ? '#9b59b6' : '#e5d4f3',
                    color: m.role === 'user' ? 'white' : '#2c2c2c',
                    padding: '10px 14px',
                    borderRadius: '16px',
                    maxWidth: '80%',
                    wordWrap: 'break-word',
                    fontSize: '14px',
                    boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
                    transition: 'all 0.2s ease-in-out',
                  }}
                >
                  {m.text}
                </span>
              </div>
            ))}

            {/* INDICADOR DE "ESCRIBIENDO..." */}
            {isTyping && (
              <div
                className="typing"
                style={{
                  textAlign: 'left',
                  margin: '6px 0 6px 10px',
                }}
              >
                <div
                  style={{
                    background: '#e5d4f3',
                    borderRadius: '14px',
                    padding: '10px 12px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '50px',
                  }}
                >
                  <div className="dot" style={dotStyle(0)}></div>
                  <div className="dot" style={dotStyle(0.2)}></div>
                  <div className="dot" style={dotStyle(0.4)}></div>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* INPUT */}
          <div
            className="chat-input"
            style={{
              display: 'flex',
              borderTop: '1px solid #ddd',
              padding: '8px',
              background: '#fff',
            }}
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Escribe un mensaje..."
              style={{
                flex: 1,
                padding: '10px',
                borderRadius: '20px',
                border: '1px solid #ccc',
                outline: 'none',
                fontSize: '14px',
                transition: 'border-color 0.2s ease',
              }}
              onFocus={(e) => (e.target.style.borderColor = '#9b59b6')}
              onBlur={(e) => (e.target.style.borderColor = '#ccc')}
            />
            <button
              onClick={sendMessage}
              style={{
                marginLeft: '8px',
                backgroundColor: '#9b59b6',
                color: 'white',
                border: 'none',
                borderRadius: '50%',
                width: '40px',
                height: '40px',
                fontSize: '16px',
                cursor: 'pointer',
                transition: 'transform 0.2s ease',
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.transform = 'scale(1.1)')
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.transform = 'scale(1.0)')
              }
            >
              ➤
            </button>
          </div>
        </div>
      )}

      {/* Animaciones inline */}
      <style>
        {`
          @keyframes fadeUp {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
          }
          @keyframes fadeIn {
            from { opacity: 0; transform: scale(0.95); }
            to { opacity: 1; transform: scale(1); }
          }
          @keyframes typing {
            0%, 80%, 100% { transform: scale(0.7); opacity: 0.4; }
            40% { transform: scale(1); opacity: 1; }
          }
        `}
      </style>
    </div>
  );
};

// Estilo animado de los tres puntitos
const dotStyle = (delay) => ({
  width: '6px',
  height: '6px',
  backgroundColor: '#7d3c98',
  borderRadius: '50%',
  margin: '0 2px',
  animation: 'typing 1s infinite',
  animationDelay: `${delay}s`,
});

export default Chatbot;
