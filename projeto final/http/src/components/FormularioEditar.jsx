import React, { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';

import { editarUsuario } from '../data/Service';

function FormularioEditar({novosDados}) {

    const [nome, setNome] = useState(novosDados.nome);
    const [email, setEmail] = useState(novosDados.email);
    const [senha, setSenha] = useState(novosDados.senha);

    const [showModal, setShowModal] = useState(false);

    function editar(e) {
        e.preventDefault();

        const usuario = {
            nome: nome,
            email: email,
            senha: senha
        }

        editarUsuario(novosDados.email, usuario);
        setShowModal(false);
    }

    return (
        <div className="d-flex justify-content-center mt-5">
            <Form style={{ maxWidth: '500px' }} onSubmit={editar}>
                <Form.Group className="mb-3" controlId="formBasicName">
                    <Form.Label>Novo nome</Form.Label>
                    <Form.Control 
                        type="text"
                        placeholder={novosDados.nome}
                        onChange={(value) => setNome(value.target.value)}
                    />
                </Form.Group>
                <Form.Group className="mb-3" controlId="formBasicEmail">
                    <Form.Label>Novo e-mail</Form.Label>
                    <Form.Control
                        type="email" 
                        placeholder={novosDados.email}
                        onChange={(value) => setEmail(value.target.value)}
                    />
                </Form.Group>
                <Form.Group className="mb-3" controlId="formBasicPassword">
                    <Form.Label>Nova senha</Form.Label>
                    <Form.Control 
                        type="password" 
                        placeholder="**********"
                        onChange={(value) => setSenha(value.target.value)}
                    />
                </Form.Group>
                <Button variant="primary" type="submit" >
                    Confirmar
                </Button>
            </Form>
        </div>
    )
}

export default FormularioEditar;