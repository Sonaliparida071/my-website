import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className='navbar'>
      <h2 className='logo'> Artistry by Sipra </h2>
      <ul>
        <li>
          <Link to='/'>Home</Link>
        </li>
        <li>
          <Link to='/about'>About</Link>
        </li>
        <li>
          <Link to='/creation'>Creations</Link>
        </li>
        <li>
          <Link to='/contact'>Contact</Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
