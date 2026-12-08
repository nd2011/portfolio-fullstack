import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Skills.css';

gsap.registerPlugin(ScrollTrigger);

const skillCategories = [
  {
    title: 'CORE_BACKEND',
    skills: ['Python', 'Java', 'Spring Boot', 'Node.js', 'Express', 'MySQL', 'MongoDB', 'Socket Realtime', 'RESTful API', 'RBAC & Security']
  },
  {
    title: 'CORE_FRONTEND',
    skills: ['React', 'React Native', 'Next.js', 'TypeScript', 'Tailwind CSS', 'IndexedDB', 'Technical SEO']
  },
  {
    title: 'UI_ENGINEERING',
    skills: ['GSAP', 'Framer Motion', 'Three.js', 'WebGL', 'CSS Shaders', 'Smooth Scroll']
  },
  {
    title: 'TESTING_DEVOPS',
    skills: ['Playwright E2E', 'Docker', 'FFmpeg', 'Git Workflow', 'Vercel / Render']
  },
  {
    title: 'SYSTEM_PRODUCT',
    skills: ['System Design', 'ERD', 'PRD', 'Quality Control (QC)', 'Product Lifecycle']
  }
];

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const blocksRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    gsap.fromTo(blocksRef.current,
      { y: 30, opacity: 0, clipPath: 'polygon(0 0, 0 0, 0 100%, 0% 100%)' },
      {
        y: 0,
        opacity: 1,
        clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
        }
      }
    );
  }, []);

  const addToRefs = (el: HTMLDivElement) => {
    if (el && !blocksRef.current.includes(el)) {
      blocksRef.current.push(el);
    }
  };

  return (
    <section className="skills-section container" id="skills" ref={sectionRef}>
      <h2 className="section-title">
        <span className="text-glitch" data-text="TECH_STACK">TECH_STACK</span>
      </h2>

      <div className="skills-layout">
        {skillCategories.map((category, index) => (
          <div className="skill-category cyber-panel" key={index} ref={addToRefs}>
            <div className="category-header">
              <span>[{category.title}]</span>
              <div className="header-line"></div>
            </div>
            <div className="skills-grid">
              {category.skills.map((skill, sIdx) => (
                <div className="skill-node" key={sIdx}>
                  <span className="node-dot"></span>
                  {skill}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
