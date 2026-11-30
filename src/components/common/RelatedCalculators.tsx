import React from 'react';
import Link from 'next/link';

export interface CalculatorLinkItem {
  href: string;
  title: string;
  tag: string;
  desc: string;
}

const ALL_CALCULATORS: CalculatorLinkItem[] = [
  {
    href: '/paint-calculator',
    title: 'Paint Calculator',
    tag: 'Interior & Exterior',
    desc: 'Wall, ceiling & trim paint in liters or gallons with door/window deductions.',
  },
  {
    href: '/concrete-calculator',
    title: 'Concrete Calculator',
    tag: 'Slabs, Piers & Steps',
    desc: 'Cubic yards, cubic meters, and 20/25 kg or 40/60/80 lb bag counts.',
  },
  {
    href: '/tile-wastage-calculator',
    title: 'Tile Wastage Calculator',
    tag: 'Flooring & Walls',
    desc: 'Tile boxes, grout weight, and edge-cut checks for grid or diagonal layouts.',
  },
  {
    href: '/fencing-calculator',
    title: 'Fencing Calculator',
    tag: 'Perimeter & Footings',
    desc: 'Posts, rails, pickets, gate deductions, and post-hole concrete bags.',
  },
  {
    href: '/gravel-calculator',
    title: 'Gravel Calculator',
    tag: 'Driveways & Drainage',
    desc: 'Crushed stone, pea gravel, and crusher run tonnage with compaction buffer.',
  },
  {
    href: '/mulch-calculator',
    title: 'Mulch Calculator',
    tag: 'Yard & Landscaping',
    desc: 'Bulk cubic yards, cubic meters, and 2 cu ft / 3 cu ft retail mulch bags.',
  },
];

const RELATED_MAP: Record<string, string[]> = {
  '/paint-calculator': [
    '/tile-wastage-calculator',
    '/concrete-calculator',
    '/fencing-calculator',
  ],
  '/concrete-calculator': [
    '/gravel-calculator',
    '/fencing-calculator',
    '/tile-wastage-calculator',
  ],
  '/mulch-calculator': [
    '/gravel-calculator',
    '/fencing-calculator',
    '/concrete-calculator',
  ],
  '/tile-wastage-calculator': [
    '/paint-calculator',
    '/concrete-calculator',
    '/gravel-calculator',
  ],
  '/fencing-calculator': [
    '/concrete-calculator',
    '/gravel-calculator',
    '/mulch-calculator',
  ],
  '/gravel-calculator': [
    '/concrete-calculator',
    '/mulch-calculator',
    '/fencing-calculator',
  ],
};

export const RelatedCalculators: React.FC<{ currentPath: string }> = ({
  currentPath,
}) => {
  const normalized = `/${currentPath.replace(/^\/+|\/+$/g, '')}`;
  const targetHrefs = RELATED_MAP[normalized] ?? [];
  const items =
    targetHrefs.length > 0
      ? targetHrefs
          .map((href) => ALL_CALCULATORS.find((c) => c.href === href))
          .filter((c): c is CalculatorLinkItem => Boolean(c))
      : ALL_CALCULATORS.filter((c) => c.href !== normalized).slice(0, 3);

  return (
    <section
      className="related-calculators no-print"
      aria-label="Related Calculators"
    >
      <h2>Related Material Calculators</h2>
      <div className="related-grid">
        {items.map((item) => (
          <Link key={item.href} href={item.href} className="related-card">
            <span className="related-card-tag">{item.tag}</span>
            <strong>{item.title}</strong>
            <span>{item.desc}</span>
          </Link>
        ))}
      </div>
      <p className="related-meta">
        Want to inspect our rounding and yield formulas? Read our{' '}
        <Link href="/methodology">Calculation Methodology</Link> or browse all{' '}
        <Link href="/">Home &amp; Renovation Estimators</Link>.
      </p>
    </section>
  );
};
