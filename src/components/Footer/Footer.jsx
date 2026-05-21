import GithubIcon from "../icons/GithubIcon";
import XIcon from "../icons/XIcon";
import InstagramIcon from "../icons/InstagramIcon";
import DiscordIcon from "../icons/DiscordIcon";
import HeartIcon from "../icons/HeartIcon";
import "./Footer.css";

function Footer() {
  return (
    <>
      <footer className="footer">
        <div className="footer-top">
          <section className="footer__info">
          <div className="footer__site-name">
            <h3>
              <span className="footer-highlight">BruceDrama</span>
            </h3>
          </div>
          <p className="footer__info-text">
            Your ultimate destination for tracking and discovering K-Dramas,
            C-Dramas and more.
          </p>
          <p className="footer__info-text">
            &copy; 2026 BruceDrama. All rights reserved.
          </p>
        </section>
        <nav className="footer__quick-links">
          <div className="footer__titles">
            <h4>Quick Links</h4>
          </div>
          <ul>
            <li>
              <a href="">Trending</a>
            </li>
            <li>
              <a href="">Geners</a>
            </li>
            <li>
              <a href="">Top Rated</a>
            </li>
            <li>
              <a href="">New Releases</a>
            </li>
            <li>
              <a href="">Watchlist</a>
            </li>
          </ul>
        </nav>
        <nav className="footer__legal">
          <div className="footer__titles">
            <h4>Legal</h4>
          </div>
          <ul>
            <li>
              <a href="">About</a>
            </li>
            <li>
              <a href="">Contact</a>
            </li>
            <li>
              <a href="">Privacy Policy</a>
            </li>
            <li>
              <a href="">Terms of Service</a>
            </li>
          </ul>
        </nav>
        <section className="footer__credits">
          <div className="footer__titles">
            <h4>Credits</h4>
          </div>
          <p>
            Data provided by{" "}
            <span className="footer-highlight">MyDramaList</span>{" "}&{" "}
            <span className="footer-highlight">AsianWiki</span>
          </p>
          <p>Images sourced from respective copyright holders.</p>
          <nav className="social-links">
            <a href="https://github.com/" target="_blank" title="GitHub">
              <GithubIcon />
            </a>
            <a href="https://discord.com/" target="_blank" title="Discord">
              <DiscordIcon />
            </a>
            <a href="https://x.com/" target="_blank" title="Twitter">
              <XIcon />
            </a>
            <a href="https://www.instagram.com/" target="_blank">
              <InstagramIcon />
            </a>
          </nav>
        </section>
        </div>
        <section id="about">
          <p>
            Made with{" "}
            <span className="footer-highlight">
              <HeartIcon />
            </span>{" "}
            by
            <span className="footer__titles"> Bruce Banner</span>
          </p>
          <p>This site is for educational and personal use only.</p>
        </section>
      </footer>
    </>
  );
}

export default Footer;
