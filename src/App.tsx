import { useState } from 'react'
import './App.css'

function App() {
  const [darkMode, setDarkMode] = useState(false);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  return (
    <div className={`app ${darkMode ? "dark" : "light"}`}>
      {/* Lâmpada clicável */}
      <img
        src={darkMode ? "white-lamp.jpg" : "/black-lamp.jpg"}
        alt="Lâmpada"
        className="lamp"
        onClick={toggleDarkMode}
      />

      {/* Mewo no centro */}
      <img src="/mewo.jpg" alt="Mewo" className="mewo" />

      {/* Texto na parte de baixo */}
      <img
        src="/waiting.jpg"
        alt="esperando algo acontecer?"
        className="texto"
      />
    </div>
  );
}

export default App;