import React, { useState } from 'react';
import ModalCepNaoEncontrado from './ModalCepNaoEncontrado';

function ComponenteEndereco({ endereco, setEndereco }) {
  const [showModal, setShowModal] = useState(false);

  const buscarEndereco = () => {
    if (endereco.cep.length !== 8) {
      setShowModal(true);
      return;
    }

    fetch(`https://viacep.com.br/ws/${endereco.cep}/json/`)
      .then((res) => res.json())
      .then((data) => {
        if (!data.erro) {
          setEndereco({
            ...endereco,
            logradouro: data.logradouro,
            bairro: data.bairro,
            localidade: data.localidade,
            uf: data.uf
          });
        } else {
          setShowModal(true);
        }
      });
  };

  return (
    <>
      <div className="mb-3 d-flex gap-2 align-items-end">
        <div>
          <label>CEP</label>
          <input
            type="text"
            className="form-control"
            value={endereco.cep}
            onChange={(e) =>
              setEndereco({ ...endereco, cep: e.target.value.replace(/\D/g, '') })
            }
            maxLength={8}
            style={{ width: '120px' }}
          />
        </div>
        <button type="button" className="btn btn-primary" onClick={buscarEndereco}>
          Buscar CEP
        </button>
      </div>

      <div className="mb-3">
        <label>Logradouro</label>
        <input
          type="text"
          className="form-control"
          value={endereco.logradouro}
          onChange={(e) => setEndereco({ ...endereco, logradouro: e.target.value })}
        />
      </div>

      <div className="mb-3">
        <label>Bairro</label>
        <input
          type="text"
          className="form-control"
          value={endereco.bairro}
          onChange={(e) => setEndereco({ ...endereco, bairro: e.target.value })}
        />
      </div>

      <div className="mb-3">
        <label>Cidade</label>
        <input
          type="text"
          className="form-control"
          value={endereco.localidade}
          onChange={(e) => setEndereco({ ...endereco, localidade: e.target.value })}
        />
      </div>

      <div className="mb-3">
        <label>Estado (UF)</label>
        <input
          type="text"
          className="form-control"
          value={endereco.uf}
          onChange={(e) => setEndereco({ ...endereco, uf: e.target.value })}
        />
      </div>

      <ModalCepNaoEncontrado show={showModal} onClose={() => setShowModal(false)} />
    </>
  );
}

export default ComponenteEndereco;
