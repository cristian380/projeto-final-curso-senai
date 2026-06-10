import React from 'react';
import { Modal, Button } from 'react-bootstrap';
import FormularioEditar from './FormularioEditar';

function ModalEditar({ mostrar, esconder, novosDados }) {
  return (
    <Modal show={mostrar} onHide={esconder}>
      <Modal.Header closeButton>
        <Modal.Title>Editando o usuário: {novosDados.nome}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <FormularioEditar novosDados={novosDados}/>
      </Modal.Body>
      <Modal.Footer>
        <Button onClick={esconder}>Fechar</Button>
      </Modal.Footer>
    </Modal>
  );
};

export default ModalEditar;