import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="hero">
      <h1>این صفحه پیدا نشد</h1>
      <p>آدرس را بررسی کنید یا از فهرست مقالات ادامه بدهید.</p>
      <p className="more">
        <Link href="/blog/">فهرست مقالات</Link>
      </p>
    </section>
  );
}
