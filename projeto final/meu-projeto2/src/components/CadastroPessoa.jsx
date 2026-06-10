import React, { useState } from "react";
import ComponenteEndereco from "./ComponenteEndereco";

function CadastroPessoa() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [telefone, setTelefone] = useState("");
  const [endereco, setEndereco] = useState({
    cep: "",
    locadrouro: "",
    bairro: "",
    uf: "",
  });

  const [mensagem, setMensagem] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const pessoa = {
      nome,
      email,
      telefone,
      endereco
    };

    try {
      const response = await fetch("http://localhost:3001/pessoas", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(pessoa),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Erro do servidor: ${response.status} - ${errorText}`);
      }

      const data = await response.json();
      console.log("Pessoa cadastrada com sucesso:", data);
      setMensagem("✔ Pessoa cadastrada com sucesso!");

      // Limpar os campos
      setNome('');
      setEmail('');
      setTelefone('');
      setEndereco({
        cep: '',
        locadrouro: '',
        bairro: '',
        uf: '',
      });
    } catch (error) {
      console.error("Erro ao cadastrar pessoa:", error);
      setMensagem(`❌ Erro ao cadastrar pessoa: ${error.message}`);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-3">
        <label htmlFor="nome" className="form-label">Nome</label>
        <input
          id="nome"
          type="text"
          className="form-control"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          required
        />
      </div>
      
      <div className="mb-3">
        <label htmlFor="telefone" className="form-label">Telefone</label>
        <input
          id="telefone"
          type="text"
          className="form-control"
          value={telefone}
          onChange={(e) => setTelefone(e.target.value)}
          required
        />
      </div>


      <div className="mb-3">
        <label htmlFor="email" className="form-label">Email</label>
        <input
          id="email"
          type="email"
          className="form-control"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </div>

      {/* Componente de endereço com busca de CEP */}
      <ComponenteEndereco endereco={endereco} setEndereco={setEndereco} />
       
      <button type="submit" className="btn btn-success mt-3">
        Cadastrar Usuario
      </button>

      {/* Exibe mensagem de sucesso ou erro */}
      {mensagem && (
        <div className="alert alert-info mt-3" role="alert">
          {mensagem}
        </div>
      )}
    </form>
  );
}

export default CadastroPessoa;
