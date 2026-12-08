import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Projects.css';

gsap.registerPlugin(ScrollTrigger);

const projectsData = [
  {
    id: 1,
    title: 'VideoCut Studio',
    desc: 'Trình chỉnh sửa Video/Audio NLE đa luồng trên Web (kiểu CapCut): multi-track timeline, 2px waveform, AI silence cut, IndexedDB offline. Backend Python tích hợp async render queue, FFmpeg concat, bảo mật CSRF/SSRF và Playwright E2E tests.',
    tags: ['Python', 'FFmpeg', 'IndexedDB', 'Playwright', 'Docker', 'Security'],
    icon: '🎬',
    image: '/projects/videocut.png',
    sourceUrl: 'https://github.com/nd2011/videocut',
    demoUrl: 'https://videocut.onrender.com/'
  },
  {
    id: 2,
    title: 'MovieLegend HRM',
    desc: 'Hệ thống quản trị nhân sự & quy trình doanh nghiệp (Web & Mobile): phân quyền RBAC chi tiết (Admin, HR, Kế toán, Leader), socket realtime, báo cáo công việc hàng ngày, luồng duyệt đơn từ & email automation.',
    tags: ['Fullstack', 'RBAC', 'Socket Realtime', 'Database Migration', 'Mobile'],
    icon: '🏢',
    image: '/projects/hrm.png',
    sourceUrl: 'https://github.com/movielegend/movielegend-hrm',
    demoUrl: 'https://movielegend-hrm-web.vercel.app/'
  },
  {
    id: 3,
    title: 'MovieLegend Storefront (MLGD)',
    desc: 'Website thương mại điện tử & trưng bày sản phẩm tương tác: 3D orbit carousel, 3D throw distance simulator, tối ưu hiệu năng (CLS, lazy-load) và Technical SEO (dynamic sitemap, FAQPage schema, GA4).',
    tags: ['React', 'TypeScript', 'Technical SEO', '3D UI', 'GA4'],
    icon: '📽️',
    image: '/projects/mlgd.jpg',
    sourceUrl: 'https://github.com/nd2011/mlgd',
    demoUrl: 'https://mlgd-1b44-2d28fl6xy-namduong.vercel.app'
  },
  {
    id: 4,
    title: 'MovieLegend Admin CMS',
    desc: 'Hệ thống CMS quản trị sản phẩm, trung tâm bảo hành (Warranty Center), xuất Excel hàng loạt, studio in tem decal QR/Barcode và trình chỉnh sửa banner có live phone viewfinder.',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Cloudinary', 'QR/Excel'],
    icon: '⚙️',
    image: '/projects/admin.jpg',
    sourceUrl: 'https://github.com/nd2011/movielegendadmin',
    demoUrl: 'https://movielegendadmin-xn9j99ool-namduong.vercel.app'
  },
  {
    id: 5,
    title: 'MovieLegend Landing Page',
    desc: 'Landing page giới thiệu giải pháp & sản phẩm MovieLegend tối ưu chuyển đổi (CRO), responsive mượt mà trên mọi thiết bị và tích hợp điều hướng mua hàng nhanh.',
    tags: ['React', 'TypeScript', 'UI/UX', 'CRO', 'Responsive'],
    icon: '🚀',
    image: '/projects/landing.png',
    sourceUrl: '#',
    demoUrl: 'https://movilegend-landingpage-nine.vercel.app/'
  },
  {
    id: 6,
    title: 'MovieLegend HR Portal',
    desc: 'Cổng thông tin tuyển dụng & nhân sự MovieLegend, hỗ trợ tra cứu vị trí ứng tuyển, tin tức nội bộ và quy trình kết nối ứng viên.',
    tags: ['React', 'TypeScript', 'HR Portal', 'UI/UX'],
    icon: '👥',
    image: '/projects/hr.png',
    sourceUrl: '#',
    demoUrl: 'https://movielegend-hr.vercel.app/'
  },
  {
    id: 7,
    title: 'Canon Camera 3D Experience',
    desc: 'Trang web giới thiệu sản phẩm máy ảnh Canon với trải nghiệm 3D tương tác chân thực (Always shoot like a Pro).',
    tags: ['WebGL', 'Three.js', 'React', 'GSAP'],
    icon: '📷',
    image: '/projects/camera.png',
    sourceUrl: '#',
    demoUrl: 'https://camera-webgi.vercel.app/'
  },
  {
    id: 8,
    title: 'Mini Core Banking Simulation',
    desc: 'Hệ thống mô phỏng core banking mini với tính năng mở tài khoản, chuyển tiền (ghi nhận sổ cái kép). Tích hợp JWT, idempotency keys, hold/freeze balance và API RESTful.',
    tags: ['Java 17', 'Spring Boot', 'MySQL', 'Hibernate', 'Flyway'],
    icon: '🏦',
    image: '/projects/corebank.png',
    sourceUrl: '#',
    demoUrl: '#'
  }
];

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    gsap.fromTo(cardsRef.current,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
        }
      }
    );
  }, []);

  const addToRefs = (el: HTMLDivElement) => {
    if (el && !cardsRef.current.includes(el)) {
      cardsRef.current.push(el);
    }
  };

  return (
    <section className="projects-section container" id="projects" ref={sectionRef}>
      <div className="projects-header">
        <h2 className="text-gradient" style={{ fontSize: '3rem' }}>Selected Works</h2>
        <p style={{ color: '#a0aec0' }}>A showcase of my recent fullstack projects.</p>
      </div>

      <div className="projects-grid">
        {projectsData.map((project) => (
          <div className="glass-panel project-card" key={project.id} ref={addToRefs}>
            {project.image ? (
              <div className="project-image-wrapper">
                <img src={project.image} alt={project.title} className="project-img" />
              </div>
            ) : (
              <div className="project-icon">
                {project.icon}
              </div>
            )}
            <div className="project-info">
              <h3>{project.title}</h3>
              <p>{project.desc}</p>
              <div className="project-tags">
                {project.tags.map(tag => (
                  <span key={tag} className="project-tag">{tag}</span>
                ))}
              </div>
            </div>
            <div className="project-links">
              {project.sourceUrl && (
                <a href={project.sourceUrl} target="_blank" rel="noopener noreferrer" className="project-link-btn" title="View Code">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                </a>
              )}
              {project.demoUrl && (
                <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="project-link-btn" title="Live Demo">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
