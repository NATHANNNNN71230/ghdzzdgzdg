import styles from '../styles/Navbar.module.css';

/**
 * Navigation bar component for Epione.
 *
 * The bar implements a glassmorphism effect using semi‑transparent
 * backgrounds and a backdrop blur. It contains the clinic’s logo on
 * the left, two anchor links in the middle and a Doctolib button on
 * the right. The Doctolib logo is rendered from a public asset
 * (stored in the `public` folder). Links can be updated once the
 * corresponding pages are available.
 */
export default function Navbar() {
  return (
    <nav className={styles.navbar}>
      {/* Left section: clinic logo */}
      <div className={styles.left}>
        <img src="/logo.png" alt="Epione logo" className={styles.logo} />
      </div>
      {/* Center section: Doctolib appointment logo */}
      <div className={styles.center}>
        <a
          href="https://www.doctolib.fr/medecin-generaliste/marmande/elodie-martle"
          target="_blank"
          rel="noopener noreferrer"
        >
          {/* Blue Doctolib logo displayed as an image */}
          <img
            src="/doctolib.png"
            alt="Prendre rendez-vous"
            className={styles.doctolibLogo}
          />
        </a>
      </div>
      {/* Right section: Google Maps pin to locate the cabinet */}
      <div className={styles.right}>
        <a
          href="https://www.google.com/maps/place/Cabinet+Epione"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img
            src="/google-maps.png"
            alt="Google Maps"
            className={styles.googleMapsLogo}
          />
        </a>
      </div>
    </nav>
  );
}