import React from 'react';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';

import { Link } from 'react-router-dom';

function Header() {
    return(
        <Navbar expand="lg" className='bg-light'>
        <Container>
          <Navbar.Brand className='fs-2' href="/">Aula de React</Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse className="justify-content-end" id="basic-navbar-nav">
            <Nav className="fs-5">
              <Link to={"/"}>Início</Link>
              <Link to="#link">Sobre nós</Link>
              <Link to="#link">Contato</Link>
              <NavDropdown title="Serviços" id="basic-nav-dropdown">
                <Link to="/usuarios">Visualizar usuários</Link>
              </NavDropdown>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    )
}

export default Header;