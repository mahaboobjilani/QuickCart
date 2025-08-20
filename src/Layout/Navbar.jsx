import { Link } from "react-router-dom";
import cartIcon from '/assets/cart-icon.jpeg';
import { useCart } from "../stores/context/CartContext";
import { useUser } from "../stores/context/UserContext";
import { useState } from "react";
import '../stores/styles/Navbar.css';
import { useLocation } from "react-router-dom";

const Navbar = () => {
  const { cartItems } = useCart();
  const { user, logout } = useUser();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const toggleDrawer = () => setDrawerOpen(prev => !prev);

  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <header className="navbar-section">
      <nav className="navSection">
        {/* Logo */}
        <Link to="/" className="custom-link">
          <div className="title">
            <img src={cartIcon} alt="Logo" className="logo-img" />
            <h2 className="brand-text">QuickCart</h2>
          </div>
        </Link>

        {/* Hamburger Menu Icon */}
        <button className="hamburger" onClick={toggleDrawer}>
          ☰
        </button>

        {/* Main Navigation (visible only on large screens) */}
        <div className="main-nav-links">
        <Link to="/" className={`main-nav-link ${isActive("/") ? "active-link" : ""}`}>Home</Link>
<Link to="/products" className={`main-nav-link ${isActive("/products") ? "active-link" : ""}`}>Products</Link>
{user && <Link to="/profile" className={`main-nav-link ${isActive("/profile") ? "active-link" : ""}`}>Profile</Link>}
<Link to="/about" className={`main-nav-link ${isActive("/about") ? "active-link" : ""}`}>About</Link>
<Link to="/contact" className={`main-nav-link ${isActive("/contact") ? "active-link" : ""}`}>Contact</Link>
        </div>

        {/* Actions */}
        <div className="nav-actions">
          {!user ? (
            <>
              <Link to="/Signup" className="signin-p" >Register</Link>
              <Link to="/Signin" className="signin-p" >SignIn</Link>
            </>
          ) : (
            <>
              <span className="welcome-user">Hi, {user.username || user.fullname}</span>
              <button className="logout-btn" onClick={logout}>Logout</button>
              <Link to="/cart" className="cart">Cart <span>{cartItems.length}</span></Link>
            </>
          )}
          
        </div>
      </nav>

      {/* Drawer Menu */}
      {drawerOpen && (
        <div className="drawer">
          <Link to="/" className={`main-nav-link ${isActive("/") ? "active-link" : ""}`}>Home</Link>
<Link to="/products" className={`main-nav-link ${isActive("/products") ? "active-link" : ""}`}>Products</Link>
{user && <Link to="/profile" className={`main-nav-link ${isActive("/profile") ? "active-link" : ""}`}>Profile</Link>}
<Link to="/about" className={`main-nav-link ${isActive("/about") ? "active-link" : ""}`}>About</Link>
<Link to="/contact" className={`main-nav-link ${isActive("/contact") ? "active-link" : ""}`}>Contact</Link>

          {!user ? (
            <Link to="/Signin" onClick={toggleDrawer}>SignIn</Link>
          ) : (
            <>
              <button onClick={() => { logout(); toggleDrawer(); }}>Logout</button>
              <Link to="/cart" onClick={toggleDrawer}>Cart ({cartItems.length})</Link>
            </>
          )}
          
        </div>
      )}
    </header>
  );
};

export default Navbar;
