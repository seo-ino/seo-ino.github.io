import { site } from '@/site.config';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <p>{site.name} — {site.description}</p>
      </div>
    </footer>
  );
}
