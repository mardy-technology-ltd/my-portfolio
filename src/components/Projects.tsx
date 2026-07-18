import styles from './Projects.module.css';

const projects = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    description: 'A full-stack Next.js commerce solution with Stripe integration and a custom admin dashboard.',
    tags: ['Next.js', 'TypeScript', 'Tailwind', 'Stripe'],
    link: '#',
  },
  {
    id: 2,
    title: 'AI Dashboard',
    description: 'Analytics dashboard powered by AI to visualize big data, built with React and Recharts.',
    tags: ['React', 'DataViz', 'Node.js'],
    link: '#',
  },
  {
    id: 3,
    title: 'Web3 NFT Marketplace',
    description: 'Decentralized application for minting and trading digital assets securely.',
    tags: ['Solidity', 'Web3.js', 'Next.js'],
    link: '#',
  }
];

export default function Projects() {
  return (
    <section id="projects" className={styles.projectsSection}>
      <div className={`container ${styles.projectsContainer}`}>
        <h2 className={styles.sectionTitle}>
          Selected <span className="text-gradient">Works</span>
        </h2>
        
        <div className={styles.projectGrid}>
          {projects.map((project) => (
            <div key={project.id} className={`${styles.projectCard} glass glow-box`}>
              <div className={styles.cardImage}>
                <div className={styles.imagePlaceholder}>
                  <span className={styles.projectNumber}>0{project.id}</span>
                </div>
              </div>
              <div className={styles.cardContent}>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className={styles.tags}>
                  {project.tags.map(tag => (
                    <span key={tag} className={styles.tag}>{tag}</span>
                  ))}
                </div>
                <a href={project.link} className={styles.projectLink}>View Project &rarr;</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
