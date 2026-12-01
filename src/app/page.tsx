import Link from 'next/link';
import { AdSlot } from '@/components/common/AdSlot';
import { JsonLd } from '@/components/common/JsonLd';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata(
  'HomeCalc Pro — Home & Renovation Material Estimators Hub',
  'Free, zero-server home renovation and landscaping material estimators for Paint, Concrete, Mulch, Tile, Fencing, and Gravel with dual Imperial/Metric units and a printable Project Bag.',
  '/'
);

const tools = [
  {
    tag: 'Interior & Exterior',
    title: 'Paint Calculator',
    href: '/paint-calculator',
    desc: 'Estimate gallons or liters with door/window deductions, ceiling & trim options, surface texture multipliers, and quart-vs-gallon container optimization.',
  },
  {
    tag: 'Slabs, Piers & Steps',
    title: 'Concrete Calculator',
    href: '/concrete-calculator',
    desc: 'Calculate cubic yards, cubic meters, weight, and 40/60/80 lb or 20/25 kg bag counts for slabs, footings, cylindrical columns, and stairs.',
  },
  {
    tag: 'Yard & Landscaping',
    title: 'Mulch Calculator',
    href: '/mulch-calculator',
    desc: 'Convert rectangular beds, circular tree rings, or direct areas into bulk cubic yards and 2 cu ft / 3 cu ft retail bags.',
  },
  {
    tag: 'Flooring & Backsplash',
    title: 'Tile Wastage Calculator',
    href: '/tile-wastage-calculator',
    desc: 'Account for grout joints, straight/offset/diagonal layout waste, boxes needed, grout weight, and centered edge-cut checks.',
  },
  {
    tag: 'Perimeter & Footings',
    title: 'Fencing Calculator',
    href: '/fencing-calculator',
    desc: 'Size posts, rails, pickets, gate deductions, and underground post-hole concrete bags in one unified bill of materials.',
  },
  {
    tag: 'Driveways & Drainage',
    title: 'Gravel Calculator',
    href: '/gravel-calculator',
    desc: 'Estimate US tons, metric tonnes, cubic yards, and compaction buffers across #57 crushed stone, pea gravel, crusher run, and river rock.',
  },
];

const hubItemListSchema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'HomeCalc Pro Material Estimators',
  itemListElement: tools.map((t, idx) => ({
    '@type': 'ListItem',
    position: idx + 1,
    name: t.title,
    url: `https://home.gsvalab.com${t.href}`,
  })),
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={hubItemListSchema} />

      <section className="page-hero">
        <h1>Home &amp; Renovation Material Estimators</h1>
        <p>
          <strong>HomeCalc Pro</strong> (<code>home.gsvalab.com</code>) is a
          free, zero-server material estimation hub built by GSVA Lab for
          homeowners, DIY renovators, landscapers, and contractors. Calculate
          exact quantities for interior remodeling and outdoor yard projects
          with instant US Imperial and Metric unit switching, IEEE-754 safe
          package rounding, and a local <strong>Project Bag</strong> that
          combines multiple rooms or yard zones into one printable hardware-store
          shopping checklist.
        </p>
      </section>

      <section className="hub-grid" aria-label="Available Material Estimators">
        {tools.map((tool) => (
          <article key={tool.href} className="hub-card">
            <div>
              <span className="hub-card-tag">{tool.tag}</span>
              <h2>{tool.title}</h2>
              <p>{tool.desc}</p>
            </div>
            <Link href={tool.href} className="btn btn-primary">
              Open {tool.title}
            </Link>
          </article>
        ))}
      </section>

      <AdSlot slotId="home-hub-mid" />

      <section className="editorial-section">
        <h2>What Each Estimator Category Covers</h2>
        <p>
          Whether you are planning a weekend interior refresh or sizing bulk
          deliveries for a backyard build, each calculator runs on deterministic
          engineering formulas with transparent waste and compaction buffers:
        </p>
        <h3>Interior &amp; Structural Renovation</h3>
        <ul>
          <li>
            <strong>
              <Link href="/paint-calculator">Paint Calculator</Link>:
            </strong>{' '}
            Sizes wall, ceiling, and baseboard trim paint in US gallons/quarts
            or metric liters, deducting standard doors and windows while
            adjusting for smooth, textured, or raw plaster porosity.
          </li>
          <li>
            <strong>
              <Link href="/tile-wastage-calculator">Tile Wastage Calculator</Link>:
            </strong>{' '}
            Accounts for grout joint pitch, straight-grid (10%), running-bond
            (15%), and diagonal/herringbone (20%) layout waste, cementitious
            grout weight, and centered edge-cut checks.
          </li>
          <li>
            <strong>
              <Link href="/concrete-calculator">Concrete Calculator</Link>:
            </strong>{' '}
            Computes net and waste-adjusted cubic yards, cubic meters, total
            slab weight, and 40/60/80 lb or 20/25 kg pre-mixed bag counts for
            slabs, footings, cylindrical piers, and steps.
          </li>
        </ul>

        <h3>Yard, Perimeter &amp; Landscaping</h3>
        <ul>
          <li>
            <strong>
              <Link href="/mulch-calculator">Mulch Calculator</Link>:
            </strong>{' '}
            Converts rectangular garden beds, circular tree rings, and custom
            areas into bulk cubic yards, cubic meters, and 2 cu ft / 3 cu ft (or
            50 L / 75 L) retail bags.
          </li>
          <li>
            <strong>
              <Link href="/gravel-calculator">Gravel Calculator</Link>:
            </strong>{' '}
            Calculates US tons, metric tonnes, and cubic yards across #57
            crushed stone, pea gravel, crusher run, all-purpose gravel, and
            river rock with plate-compaction buffers.
          </li>
          <li>
            <strong>
              <Link href="/fencing-calculator">Fencing Calculator</Link>:
            </strong>{' '}
            Generates a complete lumber and footing bill of materials—posts,
            rails, nominal-adjusted 1×6 pickets, gate deductions, and post-hole
            concrete bags after subtracting buried post volume.
          </li>
        </ul>

        <h2>How the Multi-Zone Project Bag Saves Money</h2>
        <p>
          Most online calculators force you to estimate one room or one patio at
          a time, rounding up each zone independently. If your living room needs
          1.3 gallons and your hallway needs 1.2 gallons, buying per-room totals
          4 gallons—even though the combined job only requires 2.5 gallons (3
          whole gallons).
        </p>
        <p>
          HomeCalc Pro stores your unrounded quantities in your browser&apos;s{' '}
          <code>localStorage</code> and re-aggregates matching materials across
          enabled zones. That way, you buy for the whole project without leaving
          half-used cans or extra bags in the garage.
        </p>

        <h2>Built for Field Use, Accuracy &amp; Print</h2>
        <ul>
          <li>
            <strong>100% Client-Side &amp; Private:</strong> Every calculation
            runs deterministically in your browser with zero server round-trips,
            accounts, or tracking databases. Read more on our{' '}
            <Link href="/about">About</Link> and{' '}
            <Link href="/privacy-policy">Privacy Policy</Link> pages.
          </li>
          <li>
            <strong>IEEE-754 Safe Rounding &amp; Transparent Formulas:</strong>{' '}
            Exact binary floating-point drift is prevented so boundary
            quantities never unexpectedly round up an extra bag or box. Inspect
            every assumption in our{' '}
            <Link href="/methodology">Calculation Methodology</Link>.
          </li>
          <li>
            <strong>Print Shopping Checklist:</strong> Open the{' '}
            <strong>Project Bag</strong> in the top bar and click{' '}
            <em>Print Shopping Checklist</em> for an ink-friendly, ad-free sheet
            with aisle checkboxes. Need help or want to report a formula edge
            case? <Link href="/contact">Contact GSVA Lab</Link> or review our{' '}
            <Link href="/terms">Terms of Use</Link>.
          </li>
        </ul>
      </section>
    </>
  );
}
