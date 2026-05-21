import HamburgerIcon from "../icons/HamburgerIcon";
import SearchIcon from "../icons/SearchIcon";
import LightThemeIcon from "../icons/LightThemeIcon";
import DarkThemeIcon from "../icons/DarkThemeIcon";
import "./Toolbar.css";
import { useNavigate } from "react-router-dom";

function Toolbar() {
  const navigate = useNavigate();

  function navigateToHome(){
    navigate("/")
  }
  return (
    <>
      <header className="toolbar">
        <div className="toolbar__left">
          <button className="hamburger-menu hamburger-menu--not-active hamburger-menu--active">
            <HamburgerIcon />
          </button>
          <h1 className="toolbar__site-name" onClick={navigateToHome}>BruceDrama.net</h1>
        </div>
        <div className="toolbar__right">
          <form action="" className="search-form">
            <input type="search" placeholder="Search shows..." name="query" />
          </form>
          <button className="search">
            <SearchIcon />
          </button>
          <button className="light-theme">
            <LightThemeIcon />
          </button>
          <button className="dark-theme">
            <DarkThemeIcon />
          </button>
        </div>
      </header>
      <hr />
    </>
  );
}
export default Toolbar;
