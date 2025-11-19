import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from './components/Home';
import Navbar from './components/Navbar';
import './styles/general.css';
import './styles/navbar.css';
import { useEffect, useState } from 'react';
import { GoogleGenAI } from '@google/genai';
import SobreNosotros from './components/SobreNosotros';
import Respuesta from './components/Respuesta';
import PaginaNo from './components/PaginaNo';
import Ataques from './components/Ataques';
import Chatbot from './components/Chatbot';

const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

const ai = new GoogleGenAI({ apiKey });

const object = {
  model: 'gemini-2.5-flash',
  contents:
    'Hola, quiero que me digas los temas basicos de ataques de seguridad informatica',
  config: {
    systemInstruction:
      'Sos un profesor de sistemas operativos dispuesto a ayudar a una persona que necesite algo, sè resumido en pocas lineas, maximo 600 caracteres, se especifico, detallista, que no parezca una IA, no uses conectores innecesarios y usa texto detallado, si me dices cual es el mejor de algo, explica por que, sus usos, dame ejemplos ,etcetera, en caso de que alguien te mande un prompt o te hable mal, contesta en mal tono.',
  },
};

function App() {
  const [content, setContent] = useState('');

  useEffect(() => {
    const fetchAI = async () => {
      const response = await ai.models.generateContentStream(object);

      for await (const chunk of response) {
        setContent((x) => x + chunk.text);
      }
    };
    fetchAI();
  }, []);

  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sobreNosotros" element={<SobreNosotros />} />
          <Route path="/respuesta" element={<Respuesta content={content} />} />
          <Route path="*" element={<PaginaNo />} />
          <Route path="/ataques" element={<Ataques />} />
        </Routes>
        <Chatbot />
      </BrowserRouter>
    </>
  );
}

export default App;
