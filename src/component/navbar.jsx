function Navbar() {
  return (
    <>
      <div className="pre-header" id="top">
        <div className="container">
          <div className="row">
            <div className="col-lg-8 col-sm-9">
              <div className="left-info">
                <ul>
                  <li>
                    <a href="#">
                      <i className="fa fa-phone" /> +1000 1234 5678
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <header className="header-area header-sticky">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <nav className="main-nav">
                <a href="/" className="logo">
                  <img
                    src="assets/images/logo.png"
                    alt="logo"
                    style={{ maxWidth: "112px" }}
                  />
                </a>
                <ul class="nav">
                        <li><a href="index.html">Home</a></li>
                        <li><a href="faq.html">FAQs</a></li>
                        <li><a href="about.html">About Us</a></li>
                        <li><a href="contact.html">Contact</a></li>
                    </ul> 
                 
                    <a class='menu-trigger'>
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

                  
                   
