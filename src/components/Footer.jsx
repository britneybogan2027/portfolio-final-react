
function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <p>
          &copy; {currentYear} Britney Bogan.
          All Rights Reserved.
        </p>

        <p>
          Personal Portfolio | University of Memphis
        </p>
      </div>
    </footer>
  );
}

export default Footer;
