import type { ImgHTMLAttributes } from "react";
import { Analytics } from "@vercel/analytics/react";
import { ThemeToggle } from "./ThemeToggle";

const APP_STORE_URL =
  "https://apps.apple.com/us/app/trimtrack-haircut-tracker/id6760572658";

type MarketingImageProps = Omit<
  ImgHTMLAttributes<HTMLImageElement>,
  "src"
> & {
  src: string;
  priority?: boolean;
  unoptimized?: boolean;
};

function Image({
  src,
  priority = false,
  unoptimized: _unoptimized,
  ...props
}: MarketingImageProps) {
  void _unoptimized;
  const assetPath = `${import.meta.env.BASE_URL}${src.replace(/^\/+/, "")}`;

  return (
    <img
      {...props}
      src={assetPath}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
    />
  );
}

function AppStoreButton({
  compact = false,
}: {
  compact?: boolean;
}) {
  return (
    <a
      className={`app-store-button${compact ? " compact" : ""}`}
      href={APP_STORE_URL}
      target="_blank"
      rel="noreferrer"
      aria-label="Download TrimTrack on the App Store"
    >
      <Image
        src="/download-on-the-app-store.svg"
        alt=""
        width={120}
        height={40}
        unoptimized
      />
    </a>
  );
}

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <nav className="site-nav" aria-label="Main navigation">
          <a className="brand" href="#top" aria-label="TrimTrack home">
            <Image
              src="/trimtrack-icon.png"
              alt=""
              width={42}
              height={42}
              priority
              unoptimized
              className="brand-icon"
            />
            <span>TrimTrack</span>
          </a>

          <div className="nav-links">
            <a href="#how-it-works">How it works</a>
            <a href="#ai-stylist">AI Stylist</a>
            <a href="#pro">Pro Features</a>
            <a href="#faq">FAQ</a>
          </div>

          <div className="nav-actions">
            <a
              className="nav-download-link"
              href={APP_STORE_URL}
              target="_blank"
              rel="noreferrer"
              aria-label="Download TrimTrack on the App Store"
            >
              Get the app
            </a>
            <ThemeToggle />
            <AppStoreButton compact />
          </div>
        </nav>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <h1>
            <span className="hero-title-line">Your best haircut,</span>
            <span className="hero-title-line hero-title-accent">
              remembered.
            </span>
          </h1>
          <p className="hero-lede">
            Save every cut, understand what you spend, and preview your next
            style with AI—so you always know what to ask for in the chair.
          </p>
          <div className="hero-actions">
            <AppStoreButton />
            <a className="text-link" href="#how-it-works">
              See how it works <span aria-hidden="true">↓</span>
            </a>
          </div>
          <p className="hero-note">
            Free to download · Made for iPhone · No ads
          </p>
        </div>

        <div className="hero-product" aria-label="TrimTrack app preview">
          <div className="orb orb-one" />
          <div className="orb orb-two" />
          <div className="phone phone-back">
            <Image
              src="/trimtrack-ai-after-2026-07-27.png"
              alt="TrimTrack AI Stylist showing a generated long shag preview"
              width={1179}
              height={2556}
              sizes="(max-width: 720px) 44vw, 260px"
              priority
            />
          </div>
          <div className="phone phone-front">
            <Image
              src="/trimtrack-ai-landing-2026-07-27.png"
              alt="TrimTrack AI Stylist ready to preview a new hairstyle"
              width={1179}
              height={2556}
              sizes="(max-width: 720px) 52vw, 310px"
              priority
            />
          </div>
        </div>
      </section>

      <section className="promise-strip" aria-label="TrimTrack highlights">
        <p>One app for the whole style journey.</p>
        <div className="promise-list">
          <span>Cut history</span>
          <span>Spending insights</span>
          <span>AI previews</span>
          <span>Private by design</span>
        </div>
      </section>

      <section className="how-section" id="how-it-works">
        <div className="how-heading">
          <p className="section-kicker">How TrimTrack works</p>
          <h2>Your whole haircut routine, finally connected.</h2>
          <p>
            TrimTrack keeps the useful details from each appointment and turns
            them into a clearer decision for the next one.
          </p>
        </div>

        <div className="how-steps">
          <article className="how-step">
            <span className="how-number">01</span>
            <div className="how-icon" aria-hidden="true">＋</div>
            <h3>Save the cut</h3>
            <p>
              Add the photos, barber, price, style, and notes worth remembering.
            </p>
          </article>
          <article className="how-step">
            <span className="how-number">02</span>
            <div className="how-icon" aria-hidden="true">↗</div>
            <h3>Learn your rhythm</h3>
            <p>
              See when you are due, what you usually spend, and who gets it
              right.
            </p>
          </article>
          <article className="how-step">
            <span className="how-number">03</span>
            <div className="how-icon" aria-hidden="true">✦</div>
            <h3>Preview what’s next</h3>
            <p>
              Try a new direction with AI before committing in the barber
              chair.
            </p>
          </article>
        </div>
      </section>

      <section className="ai-section" id="ai-stylist">
        <div className="ai-heading">
          <p className="section-kicker">AI hairstyle previews</p>
          <h2>
            Try the cut
            <br />
            <span>before the cut.</span>
          </h2>
          <p>
            Upload a selfie, choose a style, and see a realistic preview in
            seconds. Explore a classic cut or describe something entirely
            your own.
          </p>
        </div>

        <div className="before-after">
          <div className="ai-phone ai-before">
            <div className="ai-label">
              <span>01</span> Upload
            </div>
            <div className="phone">
              <Image
                src="/trimtrack-ai-textured-crop-before-2026-07-28.png"
                alt="A selfie in TrimTrack AI Stylist with Textured Crop selected"
                width={1179}
                height={2556}
                sizes="(max-width: 720px) 60vw, 310px"
              />
            </div>
          </div>
          <div className="ai-phone ai-after">
            <div className="ai-label">
              <span>02</span> Preview
            </div>
            <div className="phone">
              <Image
                src="/trimtrack-ai-textured-crop-after-2026-07-28.png"
                alt="AI-generated textured crop hairstyle preview in TrimTrack"
                width={1179}
                height={2556}
                sizes="(max-width: 720px) 60vw, 310px"
              />
            </div>
          </div>
        </div>

        <div className="conversion-strip conversion-strip-ai">
          <div>
            <h2>See the idea before you explain it in the chair.</h2>
          </div>
          <AppStoreButton />
        </div>
      </section>

      <section className="feature-intro" id="features">
        <p className="section-kicker">Haircut tracking</p>
        <h2>
          <span className="headline-line">No more “same as last time”</span>
          <span className="headline-accent">and hoping for the best.</span>
        </h2>
        <p>
          TrimTrack turns your haircut history into something useful: a visual
          record of what worked, what it cost, and what you want next.
        </p>
      </section>

      <section className="feature-story">
        <div className="feature-copy">
          <span className="feature-number">01</span>
          <h3>Keep the cuts worth repeating.</h3>
          <p>
            Save photos, style details, your barber, price, notes, and a rating
            after every visit. When the next appointment comes around, the
            answer is already in your pocket.
          </p>
          <ul className="check-list">
            <li>Visual haircut timeline</li>
            <li>Barber and barbershop details</li>
            <li>Search, sort, and filter in seconds</li>
          </ul>
        </div>
        <div className="story-visual history-visual">
          <div className="phone phone-story">
            <Image
              src="/trimtrack-haircut-filters-2026-07-27.png"
              alt="TrimTrack haircut filters for date, barber, rating, and price"
              width={1179}
              height={2556}
              sizes="(max-width: 720px) 70vw, 340px"
            />
          </div>
          <div className="detail-card">
            <span>Find any cut</span>
            <strong>Filter in seconds</strong>
            <p>Date · barber · rating · price</p>
            <div>Fast, flexible search</div>
          </div>
        </div>
      </section>

      <section className="feature-story feature-story-reverse">
        <div className="feature-copy">
          <span className="feature-number">02</span>
          <h3>See what your style really costs.</h3>
          <p>
            Turn every appointment into a clearer picture of your grooming
            habits. Track total spend, average cost, ratings, and the rhythm
            between your cuts.
          </p>
          <ul className="check-list">
            <li>Monthly and yearly spending trends</li>
            <li>Average cost and visit frequency</li>
            <li>Simple, glanceable analytics</li>
          </ul>
        </div>
        <div className="story-visual analytics-visual">
          <div className="analytics-glow" />
          <div className="phone phone-story phone-analytics">
            <Image
              src="/trimtrack-analytics-2026-07-27.png"
              alt="TrimTrack analytics showing haircut spending and visit trends"
              width={1179}
              height={2556}
              sizes="(max-width: 720px) 70vw, 340px"
            />
          </div>
          <div className="stat-card stat-spend">
            <span>Average cut</span>
            <strong>$75</strong>
          </div>
          <div className="stat-card stat-rhythm">
            <span>Top style</span>
            <strong>Mid Fade</strong>
          </div>
        </div>
      </section>

      <section className="conversion-strip" aria-label="Download TrimTrack">
        <div>
          <h2>Know when you’re due—and what a great cut costs.</h2>
        </div>
        <AppStoreButton />
      </section>

      <section className="pro-section" id="pro">
        <div className="pro-glow" />
        <div className="pro-grid">
          <div className="pro-copy">
            <p className="section-kicker">TrimTrack Pro</p>
            <h2>
              Free to track.
              <br />
              <span>Pro when you want more.</span>
            </h2>
            <p>
              Download free. Upgrade when you want more room to experiment, a
              richer visual history, and deeper insight into your routine.
            </p>
            <AppStoreButton />
            <small>
              Subscription options and trial eligibility are shown in the app.
              Cancel anytime through Apple.
            </small>
          </div>

          <div className="pro-benefits" aria-label="TrimTrack Pro benefits">
            <article className="pro-benefit">
              <span className="pro-benefit-icon" aria-hidden="true">✦</span>
              <div>
                <h3>More AI freedom</h3>
                <p>
                  Describe any look in your own words and explore with a higher
                  AI quota.
                </p>
              </div>
            </article>
            <article className="pro-benefit">
              <span className="pro-benefit-icon" aria-hidden="true">◎</span>
              <div>
                <h3>Personal style tools</h3>
                <p>
                  Unlock every face-shape recommendation and the Style
                  Identifier.
                </p>
              </div>
            </article>
            <article className="pro-benefit">
              <span className="pro-benefit-icon" aria-hidden="true">▧</span>
              <div>
                <h3>A complete visual record</h3>
                <p>
                  Keep up to six photos per haircut and your full AI preview
                  history.
                </p>
              </div>
            </article>
            <article className="pro-benefit">
              <span className="pro-benefit-icon" aria-hidden="true">↗</span>
              <div>
                <h3>Deeper insights</h3>
                <p>
                  Explore what you spend by year, month, and barber.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="privacy-callout">
        <div className="privacy-mark" aria-hidden="true">
          ◎
        </div>
        <div>
          <h2>Useful without being intrusive.</h2>
        </div>
        <p>
          Your haircut photos and history are private to your account. TrimTrack
          has no ads, and AI photo processing is clearly explained before you
          generate a look.
        </p>
        <a
          href="https://speedy0697.github.io/trimtrack-support/#privacy-policy"
          target="_blank"
          rel="noreferrer"
        >
          Read the privacy policy <span aria-hidden="true">↗</span>
        </a>
      </section>

      <section className="faq-section" id="faq">
        <div className="faq-heading">
          <h2>Questions, trimmed.</h2>
        </div>
        <div className="faq-list">
          <details>
            <summary>Is TrimTrack free?</summary>
            <p>
              Yes. TrimTrack is free to download and includes the core haircut
              tracker. TrimTrack Pro adds a higher AI quota, personal style
              tools, up to six photos per cut, full AI history, and deeper
              analytics.
            </p>
          </details>
          <details>
            <summary>Which devices are supported?</summary>
            <p>
              TrimTrack is made for iPhone and requires iOS 15.1 or later.
            </p>
          </details>
          <details>
            <summary>What can I save with a haircut?</summary>
            <p>
              Photos, date, price, rating, style name, barber, barbershop, and
              notes—everything you need to repeat a great cut.
            </p>
          </details>
          <details>
            <summary>Can I cancel TrimTrack Pro?</summary>
            <p>
              Yes. Subscriptions are managed through your Apple ID and can be
              changed or cancelled in your App Store account settings.
            </p>
          </details>
        </div>
      </section>

      <section className="final-cta">
        <div className="cta-glow" />
        <h2>
          Stop guessing.
          <br />
          Start tracking.
        </h2>
        <p>
          Download TrimTrack and give every haircut a better next chapter.
        </p>
        <AppStoreButton />
      </section>

      <footer>
        <a className="brand footer-brand" href="#top" aria-label="Back to top">
          <Image
            src="/trimtrack-icon.png"
            alt=""
            width={36}
            height={36}
            unoptimized
            className="brand-icon"
          />
          <span>TrimTrack</span>
        </a>
        <p>Track every cut. Know what you spend. Try new styles with AI.</p>
        <div className="footer-links">
          <a
            href="https://speedy0697.github.io/trimtrack-support/#privacy-policy"
            target="_blank"
            rel="noreferrer"
          >
            Privacy
          </a>
          <a
            href="https://speedy0697.github.io/trimtrack-support/#terms"
            target="_blank"
            rel="noreferrer"
          >
            Terms
          </a>
          <a
            href="https://www.instagram.com/trimtrack.ios"
            target="_blank"
            rel="noreferrer"
          >
            Instagram
          </a>
          <a
            href="https://www.tiktok.com/@trimtrack.ios"
            target="_blank"
            rel="noreferrer"
          >
            TikTok
          </a>
        </div>
        <small>© 2026 TrimTrack.</small>
      </footer>
      <Analytics />
    </main>
  );
}
