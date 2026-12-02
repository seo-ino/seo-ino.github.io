import { site } from '@/site.config';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="site-footer">
      <section className="wrap">
        <p>{site.name} — {site.description}</p>
      </section>
    </footer>
  );
}
