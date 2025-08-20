// src/components/SubMenu.jsx

import { Link } from "react-router-dom";
import "../styles/SubMenu.css"; // Optional: extract styles if needed

const SubMenu = () => {
  return (
    <div className="subMenu">
      <ul>
        <Link to="/mobiles" className="custom-link"><li>Mobiles</li></Link>
        <Link to="/computers" className="custom-link"><li>Computers</li></Link>
        <Link to="/watch" className="custom-link"><li>Watches</li></Link>
        <Link to="/men" className="custom-link"><li>Mens Wear</li></Link>
        <Link to="/woman" className="custom-link"><li>Woman Wear</li></Link>
        <Link to="/furniture" className="custom-link"><li>Furniture</li></Link>
        <Link to="/kitchen" className="custom-link"><li>Kitchen</li></Link>
        <Link to="/fridge" className="custom-link"><li>Fridge</li></Link>
        <Link to="/book" className="custom-link"><li>Books</li></Link>
        <Link to="/speaker" className="custom-link"><li>Speakers</li></Link>
        <Link to="/tv" className="custom-link"><li>TV's</li></Link>
        <Link to="/ac" className="custom-link"><li>AC</li></Link>
      </ul>
    </div>
  );
};

export default SubMenu;
