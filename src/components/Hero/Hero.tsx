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
            SYSTEM.READY // USER_AUTH_SUCCESS
          </div>
          
          <h1 className="hero-title text-glitch" data-text="Đoàn Nam Dương">
            Đoàn Nam Dương
          </h1>
          <h2 className="hero-subtitle">
            &gt; <span className="highlight-cyan">Fullstack Software Engineer</span>
          </h2>
          
          <div className="terminal-box cyber-panel">
            <div className="terminal-header">
              <span>root@nd2011:~</span>
            </div>
            <div className="terminal-body">
              <p className="typing-text">
                A results-driven Fullstack Software Engineer specialized in <span className="highlight">Java/Spring Boot</span> and <span className="highlight">React</span>, with an evidence-based approach to software delivery. Rather than just typing code or clearing tickets, I focus on end-to-end system optimization from UI state to backend architecture (Concurrency, Transaction Management, Database Performance) while efficiently leveraging AI Coding Agents. Strongly committed to product quality by transforming complex technical challenges into automated test suites to ensure production reliability.
              </p>
            </div>
          </div>
          
          <div className="hero-actions">
            <a href="#projects" className="btn-cyber">
              [ EXECUTE: View_Projects ]
            </a>
          </div>
        </div>

        {/* Right Visuals */}
        <div className="hero-visuals">
          <div className="hacker-stats cyber-panel">
            <div className="stat-row">
              <span className="label">SYS_MEM</span>
              <span className="value">98.5%</span>
              <div className="bar"><div className="fill" style={{width: '98.5%'}}></div></div>
            </div>
            <div className="stat-row">
              <span className="label">CPU_LOAD</span>
              <span className="value">42.0%</span>
              <div className="bar"><div className="fill" style={{width: '42%', background: 'var(--neon-cyan)'}}></div></div>
            </div>
            <div className="stat-row">
              <span className="label">NET_UPLINK</span>
              <span className="value">OPTIMAL</span>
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
