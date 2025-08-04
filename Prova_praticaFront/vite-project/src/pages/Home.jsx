import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../css/Home.css"

const Home = () => {
    const [modoEscuro, setmodoEscuro] = useState(true);
    const navigate = useNavigate();
    const mainClass = modoEscuro ? "Body dark" : "Body light";

    return (
        <main className={mainClass}>
            <section className="ContainerApresentacao">
                <h1 className="TituloContainerApresentacao">Home</h1>
                <p className="textoContainerApresentacao">
                    Olá! Este projeto foi criado com o objetivo de praticar minhas habilidades em React, integração com APIs e design responsivo.
                </p>
            </section>

            <section className="ContainerDescricao">
                <h2 className="TituloContainerDescricao">Sobre o Site</h2>
                <p className="TextoContainerDescricao">
                    Este site permite que você pesquise um endereço a partir do CEP, além de cadastrar e atualizar seus próprios endereços.
                    A proposta é ser uma ferramenta simples, prática e eficiente para gerenciar informações de localização.
                </p>
            </section>

            <button
                onClick={() => navigate("/enderecos")}
                className="btn-lista"
            >
                Acessar Lista de Endereços
            </button>

            <button
                onClick={() => setmodoEscuro(!modoEscuro)}
                className="btn-toggle"
            >
                Alternar Tema {modoEscuro ? "☀️ Claro" : "🌙 Escuro"}
            </button>
        </main>
    );
};

export default Home;
