
import './footer.css';

function Footer() {
    return(
        <div className="footer">
        <div className="footer-container">
      <div className="footer-column">
        <h3>Explore</h3>
        <a href="#">Home</a>
        <a href="#">Questions</a>
        <a href="#">Articles</a>
        <a href="#">Tutorials</a>
      </div>
      <div className="footer-column">
        <h3>Support</h3>
        <a href="#">FAQs</a>
        <a href="#">Help</a>
        <a href="#">Contact Us</a>
      </div>
      <div className="footer-column">
        <h3>Stay connected</h3>
        <div className="social-icons">
          <a href="#"><img src="https://cdn-icons-png.flaticon.com/512/733/733547.png" alt="Facebook" /></a>
          <a href="#"><img src="https://cdn-icons-png.flaticon.com/512/733/733579.png" alt="Twitter" /></a>
          <a href="#"><img src="https://cdn-icons-png.flaticon.com/512/733/733558.png" alt="Instagram" /></a>
        </div>
      </div>
    </div>

    <div className="footer-bottom">
      <p><strong>DEV@Deakin 2022</strong></p>
      <a href="#">Privacy Policy</a> |
      <a href="#">Terms</a> |
      <a href="#">Code of Conduct</a>
    </div>
    </div>
    )
}

export default Footer;