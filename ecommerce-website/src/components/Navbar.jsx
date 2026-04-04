import { NavLink } from "react-router-dom";
import search from "../assets/Icon/loupe.png";
import account from "../assets/Icon/account.png";
import perlogo from "../assets/logo.png";
import menu from "../assets/Icon/menu.png";

const Navbar = ({ setShowform,searchtext,setSearchtext}) => {
  return (
    <section>
      <nav className="top-nav">

       
        <div className="logo">
          <NavLink to="/">
            <img src={perlogo} alt="Logo" className="logo-image" />
          </NavLink>
        </div>

        
        <div className="search-div">
          <input type="checkbox" id="searchToggle" hidden />

          <label htmlFor="searchToggle" className="search-label">
            <img src={search} alt="Search" className="search-icon" />
          </label>

          <input
            type="text"
            placeholder="Search items..."
            className="input-search"
            value={searchtext}
            onChange={(e)=>setSearchtext(e.target.value)}
          />
        </div>

        
        <div className="nav-list">
          <input type="checkbox" id="check" hidden />

          <label htmlFor="check">
            <img src={menu} alt="Menu" className="menu-icon" />
          </label>

          <ul className="menu">
            <li><NavLink to="/">Home</NavLink></li>
            <li><NavLink to="/Product">Product</NavLink></li>
            <li><NavLink to="/About">About</NavLink></li>
            <li><NavLink to="/Contact">Contact</NavLink></li>
          </ul>
        </div>

       
        <button className="nav-btn" onClick={() => setShowform(true)}>
          <img src={account} alt="Account" className="nav-img" />
          Login
        </button>

      </nav>
    </section>
  );
};

export default Navbar;
