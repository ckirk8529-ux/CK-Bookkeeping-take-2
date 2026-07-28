export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <a className="fbrand" href="#top" aria-label="CK Bookkeeping Services, back to top">
          <img className="footer-mark" src="/ck-bookkeeping-footer-mark.png" alt="" aria-hidden="true" />
          <span>CK Bookkeeping Services, LLC</span>
        </a>
        <nav aria-label="Footer">
          <a href="#services">Services</a>
          <a href="#pricing">Pricing</a>
          <a href="#faq">FAQ</a>
          <a href="#contact">Contact</a>
        </nav>
        <div>© 2026 CK Bookkeeping Services, LLC. All rights reserved.</div>
      </div>
    </footer>
  );
}
