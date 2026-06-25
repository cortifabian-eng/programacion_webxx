import {useState} from 'react';
import {useNavigate, Link} from 'react-router-dom';

function Login() {
    return (
        <header> 
            <h1> ⚡ TECHSTORE</h1>
      <nav class="nav-principal">
        <ul>
          
          <Link to="/">Productos</Link>
          <Link to="/login">Login</Link>
          <Link to="/crear-producto">Nuevo Producto</Link>
          <button class="btn-carrito" id="btn-carrito">🛒<span class="contador-carrito" id="contador-carrito">0</span></button>
        </ul>
      </nav>
        </header>     
    );
}
            
export default Login;