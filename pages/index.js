import { useState, useEffect, useRef } from 'react';
import Navbar from '../components/Navbar';
import styles from '../styles/Home.module.css';

/**
 * Home page for the Epione website.  
 *
 * The page uses a full‑screen background image defined in the
 * global stylesheet. A glassmorphism navigation bar is layered on
 * top of the background and anchored at the top of the viewport.
 */
export default function Home() {
  // Blur amount applied to the hero section. It increases as you scroll down.
  const [blur, setBlur] = useState(0);

  // Track whether the service section has entered the viewport.  When
  // true, additional classes are applied to trigger animations and fade‑ins.
  const [bodyVisible, setBodyVisible] = useState(false);
  const bodyRef = useRef(null);

  useEffect(() => {
    // Update the blur based on scroll position relative to the viewport height
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const vh = window.innerHeight;
      const ratio = Math.min(scrollY / vh, 1);
      // Max blur of 8px when the next section is fully reached
      setBlur(ratio * 8);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // Use an intersection observer to start animations when the body
    // section becomes visible. Disconnect after first trigger to avoid
    // unnecessary updates.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setBodyVisible(true);
          observer.disconnect();
        }
      },
      {
        // Lower threshold so the animation triggers as soon as any part of
        // the section enters the viewport.  A value of 0.1 means 10 %
        // visibility is enough to mark it visible.
        threshold: 0.1,
      }
    );
    if (bodyRef.current) observer.observe(bodyRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Glassmorphism navigation bar remains fixed at the top */}
      <Navbar />
      {/* Hero section with the background image.  */}
      <section
        className={styles.hero}
        style={{ filter: `blur(${blur}px)` }}
      >
        {/* The hero doesn’t need additional content for now. */}
      </section>
      {/* A white section following the hero. It introduces the clinic’s services
          with an elegant animation: a blurred silhouette slides in from the
          right and reveals a sharp version on hover. Below the illustration
          sits placeholder text for each service offered by the salon. */}
      <section className={styles.whiteSection}>
        <div
          ref={bodyRef}
          className={`${styles.bodySection} ${bodyVisible ? styles.visible : ''}`}
        >
          {/* Animated container: starts off‑screen and slides into view */}
          <div className={styles.bodyImageContainer}>
            {/* Blurry silhouette shown by default */}
            <img
              src="/femme-blur.png"
              alt="Illustration floue du corps"
              className={`${styles.bodyImage} ${styles.blur}`}
            />
            {/* Sharp version appears on hover */}
            <img
              src="/femme-net.png"
              alt="Illustration nette du corps"
              className={`${styles.bodyImage} ${styles.net}`}
            />
          </div>
        </div>
      </section>
    </>
  );
}