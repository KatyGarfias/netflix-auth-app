import React, { useState } from 'react';
import axios from 'axios';

function Login({ setToken }) {

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [registro, setRegistro] = useState(false);

  const manejarEnvio = async (e) => {
    e.preventDefault();

    try {

      if (registro) {
        await axios.post('http://localhost:8000/api/register/', {
          username,
          password
        });

        setMensaje('Usuario registrado correctamente');

      } else {

        const response = await axios.post('http://localhost:8000/api/login/', {
          username,
          password
        });

        setToken(response.data.access);
        setMensaje('Inicio de sesión exitoso');
      }

    } catch (error) {
      setMensaje('Error en la operación');
    }
  };


  return (
    <div>
      <h1>CECYFLIX</h1>

      <form onSubmit={manejarEnvio}>

        <input
          type="text"
          placeholder="Usuario"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">
          {registro ? 'Registrarse' : 'Iniciar sesión'}
        </button>

      </form>

      <p>{mensaje}</p>

      <button onClick={() => setRegistro(!registro)}>
        {registro ? 'Ir a Login' : 'Crear cuenta'}
      </button>

    </div>
  );
}

export default Login;