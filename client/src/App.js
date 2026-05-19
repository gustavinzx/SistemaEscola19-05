import './App.css';
import React, { useState } from 'react';
import Axios from "axios";

function App() {
  const [values, setValues] = useState({ nome: '', idade: '' });

  const handleChangeValues = (value) => {
    setValues(prevValue => ({
      ...prevValue,
      [value.target.name]: value.target.value,
    }))
  };

  const handleClickButton = (e) => {
    e.preventDefault(); // A trava para a página não recarregar!

    Axios.post("http://localhost:3001/register", {
      nome: values.nome,
      idade: values.idade
    }).then((response) => {
      console.log("Sucesso:", response);
      alert("Aluno cadastrado com sucesso!");
    }).catch((error) => {
      console.log("Erro:", error);
      alert("Deu erro. Olha o console (F12).");
    });
  }

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <h2>Cadastro de Aluno</h2>
          <form onSubmit={handleClickButton}>
            <div className="form-group">
              <label htmlFor="nome">Nome:</label>
              <input type="text" className="form-control" name='nome' onChange={handleChangeValues} />
            </div>
            <div className="form-group mt-2">
              <label htmlFor="idade">Idade:</label>
              <input type="text" className="form-control" name='idade' onChange={handleChangeValues} />
            </div>
            <button type="submit" className="btn btn-primary mt-3">Cadastrar</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default App;