import React, { useEffect, useState } from "react";
import "../css/Endereco.css";

function Enderecos() {
  const [cep, setCep] = useState("");
  const [endereco, setEndereco] = useState(null);
  const [erro, setErro] = useState("");
  const [modoClaro, setModoClaro] = useState(false); // Agora começa no modo escuro

  const alternarTema = () => setModoClaro((prev) => !prev);

  useEffect(() => {
    if (cep.length === 8) {
      fetch(`https://viacep.com.br/ws/${cep}/json/`)
        .then((response) => response.json())
        .then((data) => {
          if (data.erro) {
            setErro("CEP não encontrado.");
            setEndereco(null);
          } else {
            setEndereco(data);
            setErro("");
          }
        })
        .catch(() => {
          setErro("Erro ao buscar o CEP.");
          setEndereco(null);
        });
    }
  }, [cep]);

  const mainClass = modoClaro ? "Body modoClaro" : "Body modoEscuro";

  return (
    <div className={mainClass}>
      <div className="ContainerDescricao">
        <h1 className="TituloContainerDescricao">Buscar Endereço</h1>

        <input
          type="text"
          maxLength="8"
          className="cepInput"
          placeholder="Digite o CEP (somente números)"
          value={cep}
          onChange={(e) => setCep(e.target.value)}
        />

        <button onClick={alternarTema}>
          Mudar para modo {modoClaro ? "escuro" : "claro"}
        </button>

        {erro && <p className="erro">{erro}</p>}

        {endereco && (
          <div className="addressCard">
            <p><strong>Rua:</strong> {endereco.logradouro}</p>
            <p><strong>Bairro:</strong> {endereco.bairro}</p>
            <p><strong>Cidade:</strong> {endereco.localidade}</p>
            <p><strong>Estado:</strong> {endereco.uf}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Enderecos;
