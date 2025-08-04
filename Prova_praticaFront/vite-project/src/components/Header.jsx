import React from "react";
import css from ''
import { Link } from "react-router-dom";

function Header() {
    return (
        <nav>
          <Link to="/">Home</Link> | <Link to="Endereco">Endereco</Link> | <Link to="Sobre">Sobre</Link>
        </nav>
    )
}

export default Header;