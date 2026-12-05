import { posts } from "#site/content";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Mail } from "lucide-react";
import { formatDate } from "@/lib/utils";
import { SiteConfig } from "@/config/site";
import { Icons } from "@/components/icons";

const publishedPosts = sortPostsDesc(posts.filter((post) => post.published));

const slugOf = (post: { slug: string }) => post.slug.replace(/^blog\//, "");

function sortPostsDesc(list: typeof posts) {
  return [...list].sort((a, b) => b.date.localeCompare(a.date));
}

const featured =
  publishedPosts.find((post) => slugOf(post) === "yamin-poem") ?? publishedPosts[0];

const latest = publishedPosts.filter((post) => slugOf(post) !== slugOf(featured)).slice(0, 3);

const eyebrow = (tags?: string[]) =>
  (tags?.[0] ?? "Tribute").replace(/[-_]/g, " ");

export default function Home() {
  return (
    <div className="frontpage">
      <div className="bp-container">
        {/* Masthead */}
        <header className="bp-masthead">
          <p className="bp-kicker" style={{ marginBottom: "0.9rem" }}>A memorial gazette · est. August 2024</p>
          <p className="bp-name">Pioneers of MIST</p>
          <div className="bp-dateline" style={{ marginTop: "1.1rem" }}>
            <span>A digital memory space</span>
            <span>Two martyrs · July 18 &amp; 20, 2024</span>
            <span>Bangla &amp; English</span>
          </div>
        </header>

        {/* Headline */}
        <h1 className="bp-headline">Remembered.</h1>

        <p className="bp-names">Shykh Aashhabul Yamin · Md. Rakibul Hussein</p>
        <p className="bp-bangla">শাইখ আসসাবুল ইয়ামিন · রাকিব হাসান</p>

        <p className="bp-subline" style={{ marginTop: "1.35rem" }}>
          The two martyrs of MIST — a digital memory kept in the voice of their circle, in Bangla and English.
        </p>

        {/* Featured tribute */}
        <Link href={`/blog/${slugOf(featured)}`} className="bp-feature">
          <div className="bp-feature-body">
            <span className="bp-feature-tag">Featured tribute</span>
            <h2 className="bp-feature-title">{featured.title}</h2>
            <p className="bp-feature-meta">MIST CSE-21 · Martyred July 18, 2024</p>
            <div className="bp-stats">
              <div className="bp-stat">
                <span className="bp-stat-label">Batch</span>
                <span className="bp-stat-value">CSE-21</span>
              </div>
              <div className="bp-stat">
                <span className="bp-stat-label">Martyred</span>
                <span className="bp-stat-value">July 18, 2024</span>
              </div>
              <div className="bp-stat">
                <span className="bp-stat-label">Tribute</span>
                <span className="bp-stat-value">{formatDate(featured.date)}</span>
              </div>
            </div>
          </div>
          <span className="bp-cta">
            Read the tribute
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </Link>

        {/* Three-cell ruled row */}
        <div className="bp-cells">
          {latest.map((post) => (
            <Link key={post.slug} href={`/blog/${slugOf(post)}`} className="bp-cell">
              <span className="bp-cell-eyebrow">{eyebrow(post.tags)}</span>
              <span className="bp-cell-title">{post.title}</span>
              <span className="bp-cell-meta">{formatDate(post.date)}</span>
            </Link>
          ))}
        </div>
        <Link href="/blog" className="bp-see-all">
          Read all tributes
        </Link>

        {/* Martyrs band */}
        <div className="bp-band-divider">
          <span className="bp-band-title">The two pioneers</span>
        </div>

        <div className="bp-martyrs">
          {/* Yamin */}
          <Link href="/blog/yamin-poem" className="bp-card">
            <span className="bp-photo">
              <Image
                src="/SY_profile.jpg"
                alt="Shykh Aashhabul Yamin"
                fill
                sizes="(max-width: 720px) 6.5rem, 8.5rem"
                className="object-cover"
              />
            </span>
            <span>
              <span className="bp-card-eyebrow">Martyr · CSE-21</span>
              <span className="bp-card-name" style={{ display: "block" }}>Shykh Aashhabul Yamin</span>
              <p className="bp-card-bio">
                A brilliant, kind-hearted student of Computer Science &amp; Engineering batch 2021
                who stood firm in his values and sacrificed his life on July 18, 2024.
              </p>
              <span className="bp-card-link">
                Read Yamin&apos;s tribute
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </span>
            </span>
          </Link>

          {/* Rakib */}
          <Link href="/blog/rakib-vai" className="bp-card">
            <span className="bp-photo">
              <Image
                src="/SR_profile.png"
                alt="Md. Rakibul Hussein"
                fill
                sizes="(max-width: 720px) 6.5rem, 8.5rem"
                className="object-cover"
              />
            </span>
            <span>
              <span className="bp-card-eyebrow">Martyr · ME-11</span>
              <span className="bp-card-name" style={{ display: "block" }}>Md. Rakibul Hussein</span>
              <p className="bp-card-bio">
                A charismatic Mechanical Engineering alumnus who stepped forward during the
                protests and was martyred on July 20, 2024.
              </p>
              <span className="bp-card-link">
                Read Rakib&apos;s tribute
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </span>
            </span>
          </Link>
        </div>

        {/* Close — the gazette colophon */}
        <footer className="bp-close">
          <div className="bp-close-block">
            <span className="bp-close-name">Pioneers of MIST</span>
            <span className="bp-close-motto">Their names kept · their voices archived</span>
            <p className="bp-close-dedication">
              Dedicated in solemn memory of Shykh Aashhabul Yamin, Md. Rakibul Hussein, and all
              the courageous students of the Military Institute of Science and Technology.
            </p>
          </div>
          <div className="bp-close-block bp-close-right">
            <span className="bp-close-links">
              <a
                href="mailto:hello@example.com"
                className="bp-close-link"
                aria-label="Mail the Pioneers of MIST circle"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={SiteConfig.links.github}
                target="_blank"
                rel="noreferrer"
                className="bp-close-link"
                aria-label="Pioneers of MIST on GitHub"
              >
                <Icons.gitHub className="h-4 w-4" />
              </a>
            </span>
            <span>
              &copy; {new Date().getFullYear()} {SiteConfig.author}
            </span>
          </div>
        </footer>
      </div>
    </div>
  );
}
