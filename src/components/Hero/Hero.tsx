import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import './Hero.css';

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Glitch effect sequence for the title
      gsap.to('.glitch-anim', {
        x: () => Math.random() * 10 - 5,
        y: () => Math.random() * 10 - 5,
        opacity: () => Math.random() * 0.5 + 0.5,
        duration: 0.1,
        repeat: -1,
        yoyo: true,
        ease: 'steps(1)',
        delay: 2
      });

      // Typing effect for the bio
      gsap.fromTo('.typing-text', 
        { width: 0 },
        { width: '100%', duration: 3, ease: 'steps(40)', delay: 1 }
      );
    }, containerRef);
    
    return () => ctx.revert();
  }, []);

  return (
    <section className="hero-container container" ref={containerRef}>
      <div className="hero-cyber-grid">
        
        {/* Left Content */}
        <div className="hero-content">
          <div className="system-status">
            <span className="blink-dot"></span>
            SYSTEM.ONLINE // OPEN_TO_WORK · FULLSTACK
          </div>
          
          <h1 className="hero-title text-glitch" data-text="Đoàn Nam Dương">
            Đoàn Nam Dương
          </h1>
          <h2 className="hero-subtitle">
            &gt; <span className="highlight-cyan">Junior Fullstack Engineer</span>
          </h2>
          
          <div className="terminal-box cyber-panel">
            <div className="terminal-header">
              <span>root@nd2011:~</span>
            </div>
            <div className="terminal-body">
              <p className="typing-text">
                Junior Fullstack Engineer tập trung vào xây dựng sản phẩm chạy thật (production) từ đầu đến cuối: <span className="highlight">React / TypeScript</span> (3D UI, tối ưu hiệu năng, Technical SEO) kết hợp <span className="highlight">Python / Node.js / Java</span> (async render queue, RBAC, Socket Realtime, bảo mật CSRF/SSRF). Luôn ưu tiên chất lượng hệ thống với <span className="highlight">Playwright E2E</span> và Docker.
              </p>
            </div>
          </div>
          
          <div className="hero-actions">
            <a href="#projects" className="btn-cyber">
              [ EXECUTE: View_Projects ]
            </a>
            <a href="#contact" className="btn-cyber" style={{ marginLeft: '1rem' }}>
              [ CONTACT_ME ]
            </a>
          </div>
        </div>

        {/* Right Visuals */}
        <div className="hero-visuals">
          <div className="hacker-stats cyber-panel">
            <div className="stat-row">
              <span className="label">PRODUCTION_APPS</span>
              <span className="value">4+ Live</span>
              <div className="bar"><div className="fill" style={{width: '92%'}}></div></div>
            </div>
            <div className="stat-row">
              <span className="label">CORE_STACK</span>
              <span className="value">React · TS · Python</span>
              <div className="bar"><div className="fill" style={{width: '88%', background: 'var(--neon-cyan)'}}></div></div>
            </div>
            <div className="stat-row">
              <span className="label">QA_&_SECURITY</span>
              <span className="value">Playwright · RBAC</span>
            </div>
          </div>
          <div className="cyber-circle">
            <div className="circle-inner"></div>
            <div className="circle-outer"></div>
          </div>
        </div>

      </div>
    </section>
  );
}
