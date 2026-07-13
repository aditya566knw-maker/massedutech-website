import { Link } from 'react-router-dom';
import { Linkedin, Twitter, Github, Youtube } from 'lucide-react';
import { COMPANY, ROUTES } from '@/constants';
import { Logo } from './Logo';
import styles from './Footer.module.scss';

const columns = [
  {
    title: 'Product',
    links: [
      { label: 'Products', to: ROUTES.products },
      { label: 'Solutions', to: ROUTES.solutions },
      { label: 'Institutions', to: ROUTES.institutions },
      { label: 'Corporate', to: ROUTES.corporate },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', to: ROUTES.about },
      { label: 'Careers', to: ROUTES.careers },
      { label: 'Blog', to: ROUTES.blog },
      { label: 'Contact', to: ROUTES.contact },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy Policy', to: ROUTES.privacy },
      { label: 'Terms of Service', to: ROUTES.terms },
      { label: 'Resources', to: ROUTES.resources },
    ],
  },
];

const socials = [
  { icon: Linkedin, href: COMPANY.social.linkedin, label: 'LinkedIn' },
  { icon: Twitter, href: COMPANY.social.twitter, label: 'Twitter' },
  { icon: Github, href: COMPANY.social.github, label: 'GitHub' },
  { icon: Youtube, href: COMPANY.social.youtube, label: 'YouTube' },
];

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.brand}>
          <Link to={ROUTES.home} className={styles.brandLink}>
            <Logo />
            <span>{COMPANY.name}</span>
          </Link>
          <p>{COMPANY.tagline}</p>
          
          {/* Live System Status Widget */}
          <div className={styles.statusWidget}>
            <span className={styles.statusDot}></span>
            <span className={styles.statusText}>All systems operational</span>
          </div>

          <div className={styles.socials}>
            {socials.map(({ icon: Icon, href, label }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className={styles.socialLink}>
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        {columns.map((col) => (
          <div key={col.title} className={styles.col}>
            <h4>{col.title}</h4>
            {col.links.map((l) => <Link key={l.to} to={l.to}>{l.label}</Link>)}
          </div>
        ))}
      </div>

      <div className={styles.bottom}>
        <div className={`container ${styles.bottomInner}`}>
          <span>© {new Date().getFullYear()} {COMPANY.name} Inc. All rights reserved.</span>
          <div className={styles.bottomMeta}>
            <span>{COMPANY.address}</span>
            <span className={styles.divider}>|</span>
            <select className={styles.langSelector} aria-label="Select Language" defaultValue="en">
              <option value="en">English (US)</option>
              <option value="es">Español</option>
              <option value="fr">Français</option>
              <option value="de">Deutsch</option>
            </select>
          </div>
        </div>
      </div>
    </footer>
  );
}
