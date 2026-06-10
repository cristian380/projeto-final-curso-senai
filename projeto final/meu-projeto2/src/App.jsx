import React, { useState, useEffect } from 'react';
import CadastroPessoa from './components/CadastroPessoa';
import Login from './components/Login';

function App() {
  const [usuarioLogado, setUsuarioLogado] = useState(null);

  useEffect(() => {
    const usuarioSalvo = localStorage.getItem('usuarioLogado');
    if (usuarioSalvo) {
      setUsuarioLogado(JSON.parse(usuarioSalvo));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('usuarioLogado');
    setUsuarioLogado(null);
  };

  return (
    <div className="container">
      {usuarioLogado ? (
        <>
          <div className="d-flex justify-content-between align-items-center mt-3">
            <h4>Bem-vindo, {usuarioLogado.usuario}!</h4>
            <button className="btn btn-outline-danger" onClick={handleLogout}>
              Sair
            </button>
          </div>
          <CadastroPessoa />
        </>
      ) : (
        <Login onLogin={setUsuarioLogado} />
      )}
    </div>
  );
}

export default App;

