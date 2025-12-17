import "../assets/css/animate.css";
import "../assets/css/fontawesome.css";
import "../assets/css/flex-slider.css";
import "../assets/css/owl.css";
import "../assets/css/templatemo-tale-seo-agency.css";

import logo from "../assets/images/logo.png";

function Navbar() {
  return (
    <>
      {/* TOP HEADER */}
      <div className="pre-header">
        <div className="container">
          <div className="row">
            <div className="col-lg-8 col-sm-8">
              <ul className="info">
                <li>
                  <a href="#"><i className="fa fa-phone"></i> +000 1234 5678</a>
                </li>
                <li>
                  <a href="#"><i className="fa fa-envelope"></i> infocompany@email.com</a>
                </li>
                <li>
                  <a href="#"><i className="fa fa-map-marker"></i> St. London 54th Bull</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* MAIN HEADER */}
      <header className="header-area header-sticky">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <nav className="main-nav">
                {/* LOGO */}
                <a href="/" className="logo">
                  <img src={logo} alt="Tale SEO" style={{ maxWidth: "112px" }} />
                </a>

                {/* MENU */}
                <ul className="nav">
                  <li><a href="/">Home</a></li>
                  <li><a href="/">FAQs</a></li>
                  <li><a href="/" className="active">About Us</a></li>
                  <li><a href="/">Contact</a></li>
                </ul>

                <a className="menu-trigger">
                  <span>Menu</span>
                </a>
              </nav>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}

export default Navbar;
