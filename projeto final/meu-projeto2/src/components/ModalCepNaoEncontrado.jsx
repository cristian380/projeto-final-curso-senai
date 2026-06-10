import React from 'react';
import { Modal, Button } from 'react-bootstrap';

function ModalCepNaoEncontrado({ show, onClose }) {
  return (
    <Modal show={show} onHide={onClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>CEP não encontrado</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        O CEP informado é inválido ou não foi encontrado. Verifique e tente novamente.
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onClose}>
          Fechar
        </Button>
      </Modal.Footer>
    </Modal>
  );
}

export default ModalCepNaoEncontrado;
