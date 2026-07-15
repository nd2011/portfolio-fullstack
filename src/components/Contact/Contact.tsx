import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Contact.css';

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.fromTo('.contact-panel',
      { y: 50, opacity: 0, scale: 0.95 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        }
      }
    );
  }, []);

  return (
    <section className="contact-section container" id="contact" ref={sectionRef}>
      <h2 className="section-title">
        <span className="text-glitch" data-text="ESTABLISH_CONNECTION">ESTABLISH_CONNECTION</span>
      </h2>

      <div className="cyber-panel contact-panel">
        <div className="panel-header">
          <span className="blink-dot"></span>
          NETWORK.STATUS: ONLINE
        </div>
        
        <div className="contact-info-grid">
          <div className="info-block">
            <span className="info-label">PHONE_UPLINK</span>
            <a href="tel:0347941047" className="info-value">0347941047</a>
          </div>
          <div className="info-block">
            <span className="info-label">EMAIL_PROTOCOL</span>
            <a href="mailto:nam95218@gmail.com" className="info-value">nam95218@gmail.com</a>
          </div>
          <div className="info-block">
            <span className="info-label">GEO_LOCATION</span>
            <span className="info-value">Hà Nội, Vietnam</span>
          </div>
          <div className="info-block">
            <span className="info-label">GIT_REPOSITORY</span>
            <a href="https://github.com/nd2011" target="_blank" rel="noreferrer" className="info-value hover-cyan">github.com/nd2011</a>
          </div>
        </div>
        
        <div className="action-area">
          <a href="mailto:nam95218@gmail.com" className="btn-cyber">
            [ INIT_MESSAGE ]
          </a>
        </div>
      </div>
      
      <footer className="cyber-footer">
        <div className="footer-line"></div>
        <p>&copy; {new Date().getFullYear()} Đoàn Nam Dương. SYS_V 1.0.0</p>
      </footer>
    </section>
  );
}
