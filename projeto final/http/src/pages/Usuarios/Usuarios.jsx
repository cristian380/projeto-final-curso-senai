import React from "react";
import Header from "../../components/Header";
import { useState, useEffect } from "react";
import { listarTodos, excluirUsuario } from "../../data/Service";
import Button from "react-bootstrap/esm/Button";
import ModalEditar from "../../components/ModalEditar";

export default function Usuarios() {

  const [usuarios, setUsuarios] = useState([]);
  const [usuarioParaEditar, setUsuarioParaEditar] = useState({});
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    setUsuarios(listarTodos);
  }, [])


  const handleEdit = (usuario) => {
    setUsuarioParaEditar(usuario);
    setShowModal(true);
  }

  const handleDelete = (email) => {
    excluirUsuario(email);
    setUsuarios(usuarios.filter(usuario => usuario.email !== email));
  }

  return (
    <>
      <Header />
      {
        usuarios.map((usuario) => (
          <div key={usuario.email}>
            <div>
              <ul>
                <li>Nome: {usuario.nome}</li>
                <li>E-mail: {usuario.email}</li>
              </ul>
            </div>
            <div>
              <Button onClick={() => {handleEdit(usuario)}}>Editar</Button>
              <Button onClick={() => {handleDelete(usuario.email)}}>Excluir</Button>
            </div>
          </ div>
        ))
      }
      <ModalEditar mostrar={showModal} esconder={() => setShowModal(false)} novosDados={usuarioParaEditar} />
    </>
  )
}