import Link from 'next/link';
import { site } from '@/site.config';

export type Crumb = { name: string; href: string };

export default function Breadcrumbs({ items }: { items: Crumb[] }) {
    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: items.map((item, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: item.name,
            item: `${site.url}${item.href}`,
        })),
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
                }}
            />
            <nav aria-label="مسیر صفحه" className="breadcrumbs">
                <ol>
                    {items.map((item, i) => {
                        const isLast = i === items.length - 1;
                        return (
                            <li key={item.href}>
                                {isLast ? (
                                    <span aria-current="page">{item.name}</span>
                                ) : (
                                    <Link href={item.href}>{item.name}</Link>
                                )}
                            </li>
                        );
                    })}
                </ol>
            </nav>
        </>
    );
}