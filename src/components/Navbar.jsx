import { Link } from "react-router-dom";

function Navbar({ cartCount }) {
  return (
    <nav className="navbar">
      <h2>Bhuvanesh Shopy</h2>

      <div className="nav-links">
        <Link to="/">Home</Link>

        <Link to="/cart">
          Cart ({cartCount})
        </Link>
      
      </div>
    </nav>
  );
}

export default Navbar;