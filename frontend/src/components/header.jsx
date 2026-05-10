import { NavLink } from "react-router-dom";
import '../style/Home.css';
import logo from '../assets/logo.png';

function Header() {
  return (
    <nav className="home-header">
      <div className="nav-left">
        <img src={logo} alt="Logo" className="logo" />
      </div>

      <div className="nav-right">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/Uploadcv">Upload CV</NavLink>
        <NavLink to="/CoverLetter">Cover Letter</NavLink>
        <NavLink to="/ResumeBuilder">Resume Builder</NavLink>
      </div>
    </nav>
  );
}

export default Header;