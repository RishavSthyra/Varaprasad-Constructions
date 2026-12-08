// Content, classes and DOM order preserved from about.html.
import Header from "../../../components/Header";
import Footer from "../../../components/Footer";
export const metadata = {
  title: "About Us | Vara Prasad Developers",
  description:
    "Vara Prasad Constructions is a real estate development and construction company based out of Hyderabad, delivering thoughtfully designed residences for over 25 years.",
};
export default function Page() {
  return (
    <>
      <noscript>
        {"\n    "}
        <style
          dangerouslySetInnerHTML={{
            __html:
              "\n      .reveal-up {\n        opacity: 1 !important;\n        transform: none !important;\n        animation: none !important;\n      }\n\n      .page-banner-bg {\n        transform: none !important;\n        animation: none !important;\n      }\n    ",
          }}
        />
        {"\n  "}
      </noscript>
      {"\n  "}
      <Header />
      {"\n\n  "}
      <main>
        {"\n\n    "}
        <section className={"page-banner"}>
          {"\n      "}
          <div
            className={"page-banner-bg about-banner-bg"}
            aria-hidden={"true"}
          ></div>
          {"\n      "}
          <div className={"page-banner-wash"} aria-hidden={"true"}></div>
          {"\n\n      "}
          <div className={"page-banner-content reveal-up"}>
            {"\n        "}
            {"\n        "}
            <span className={"page-banner-eyebrow"}>
              {"About Vara Prasad Constructions"}
            </span>
            {"\n        "}
            <h1 className={"page-banner-title heading-lines"}>
              {"\n          "}
              <span className={"line-mask"}>
                <span className={"line-inner"}>{"Constructing"}</span>
              </span>
              {"\n          "}
              <span className={"line-mask"}>
                <span className={"line-inner title-accent"}>
                  {"Your Legacy"}
                </span>
              </span>
              {"\n        "}
            </h1>
            {"\n      "}
          </div>
          {"\n    "}
        </section>
        {"\n\n    "}
        <section className={"about-story header-light-trigger"} id={"about"}>
          {"\n      "}
          <div className={"about-story-grid"}>
            {"\n        "}
            <div className={"about-story-copy reveal-up"}>
              {"\n          "}
              <span className={"section-eyebrow"}>{"Who We Are"}</span>
              {"\n          "}
              <h2 className={"section-heading heading-lines"}>
                {"\n            "}
                <span className={"line-mask"}>
                  <span className={"line-inner"}>
                    {"A Legacy Built on Trust & Craftsmanship"}
                  </span>
                </span>
                {"\n          "}
              </h2>
              {"\n          "}
              <div className={"section-divider"} aria-hidden={"true"}>
                <span></span>
              </div>
              {"\n          "}
              <p>
                {
                  "\n            Mr. R.V.S. Vara Prasad is the founder of Vara Prasad Constructions. He has built the company around a simple belief - exceptional spaces begin with a clear vision and are defined by the quality of their execution. His approach combines a deep understanding of real estate with an unwavering commitment to craftsmanship, thoughtful planning, and lasting value. Under his leadership, the company continues to create distinctive residential communities shaped by quality, integrity, and a long-term vision for better living.\n          "
                }
              </p>
              {"\n          "}
              {"\n\n          "}
              <a href={"index.html#projects"} className={"about-cta"}>
                {"\n            "}
                <span className={"about-cta-text"}>
                  {"Explore Our Projects"}
                </span>
                {"\n            "}
                <svg
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"1.4"}
                >
                  {"\n              "}
                  <path d={"M5 12h14M13 6l6 6-6 6"}></path>
                  {"\n            "}
                </svg>
                {"\n          "}
              </a>
              {"\n        "}
            </div>
            {"\n\n        "}
            <div className={"about-story-media reveal-up"}>
              {"\n          "}
              <div className={"about-story-media-frame"}>
                {"\n            "}
                <img
                  src={"assets/aishwarya-pride-project.png"}
                  alt={"A Vara Prasad Developers completed residence"}
                />
                {"\n          "}
              </div>
              {"\n          "}
              <div className={"about-story-badge"}>
                {"\n            "}
                <strong>{"25+"}</strong>
                {"\n            "}
                <span>{"Years of Excellence"}</span>
                {"\n          "}
              </div>
              {"\n        "}
            </div>
            {"\n      "}
          </div>
          {"\n    "}
        </section>
        {"\n\n    "}
        <section className={"about-stats reveal-up"}>
          {"\n      "}
          <div className={"about-stats-grid"}>
            {"\n        "}
            <div className={"about-stat"}>
              {"\n          "}
              <strong>{"25+"}</strong>
              {"\n          "}
              <span>{"Years of Experience"}</span>
              {"\n        "}
            </div>
            {"\n        "}
            <div className={"about-stat"}>
              {"\n          "}
              <strong>{"Hyderabad"}</strong>
              {"\n          "}
              <span>{"Rooted & Trusted Locally"}</span>
              {"\n        "}
            </div>
            {"\n        "}
            <div className={"about-stat"}>
              {"\n          "}
              <strong>{"100%"}</strong>
              {"\n          "}
              <span>{"Customer-Centric Commitment"}</span>
              {"\n        "}
            </div>
            {"\n      "}
          </div>
          {"\n    "}
        </section>
        {"\n\n    "}
        <section className={"about-whatwedo"}>
          {"\n      "}
          <div className={"about-section-head reveal-up"}>
            {"\n        "}
            <span className={"section-eyebrow"}>{"What We Do"}</span>
            {"\n        "}
            <h2 className={"section-heading heading-lines"}>
              {"\n          "}
              <span className={"line-mask"}>
                <span className={"line-inner"}>{"Built On Vision."}</span>
              </span>
              {"\n          "}
              <span className={"line-mask"}>
                <span className={"line-inner"}>{"Driven By Value."}</span>
              </span>
              {"\n        "}
            </h2>
            {"\n        "}
            <div className={"section-divider"} aria-hidden={"true"}>
              <span></span>
            </div>
            {"\n      "}
          </div>
          {"\n\n      "}
          <div className={"whatwedo-grid"}>
            {"\n        "}
            <div className={"whatwedo-card reveal-up"}>
              {"\n          "}
              <span className={"whatwedo-icon"} aria-hidden={"true"}>
                {"\n            "}
                <svg
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"1.3"}
                >
                  {"\n              "}
                  <path
                    d={"M5 4h14M7 4v15M11 4v15M13 4v15M17 4v15M4 20h16"}
                  ></path>
                  {"\n            "}
                </svg>
                {"\n          "}
              </span>
              {"\n          "}
              <h3>{"Creating Spaces That Endure"}</h3>
              {"\n          "}
              <p>
                {
                  "From thoughtfully planned homes to large-scale developments, we create spaces that bring together\n            purposeful design, lasting quality and everyday comfort."
                }
              </p>
              {"\n        "}
            </div>
            {"\n\n        "}
            <div className={"whatwedo-card reveal-up"}>
              {"\n          "}
              <span className={"whatwedo-icon"} aria-hidden={"true"}>
                {"\n            "}
                <svg
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"1.3"}
                >
                  {"\n              "}
                  <circle cx={"12"} cy={"12"} r={"8"}></circle>
                  {"\n              "}
                  <path
                    d={
                      "M12 7.5v9M9.3 9.6c0-1.2 1.2-1.8 2.7-1.8s2.7.7 2.7 1.9-1.2 1.7-2.7 1.9-2.7.8-2.7 2 1.2 1.9 2.7 1.9 2.7-.6 2.7-1.7"
                    }
                  ></path>
                  {"\n            "}
                </svg>
                {"\n          "}
              </span>
              {"\n          "}
              <h3>{"Building Value Beyond Walls"}</h3>
              {"\n          "}
              <p>
                {
                  "Every decision is guided by one simple principle — to deliver more. More thought, more\n            quality and more long-term value in every square foot we create."
                }
              </p>
              {"\n        "}
            </div>
            {"\n\n        "}
            <div className={"whatwedo-card reveal-up"}>
              {"\n          "}
              <span className={"whatwedo-icon"} aria-hidden={"true"}>
                {"\n            "}
                <svg
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"1.3"}
                >
                  {"\n              "}
                  <path d={"M4 5.5h16v10H9l-4 4v-4H4v-10z"}></path>
                  {"\n              "}
                  <path d={"M8 9.5h8M8 12.5h5"}></path>
                  {"\n            "}
                </svg>
                {"\n          "}
              </span>
              {"\n          "}
              <h3>{"Relationships Built On Trust"}</h3>
              {"\n          "}
              <p>
                {
                  "For us, the journey doesn’t end with a transaction. With transparency, integrity and\n            personalised guidance, we build relationships that last well beyond handover."
                }
              </p>
              {"\n        "}
            </div>
            {"\n      "}
          </div>
          {"\n    "}
        </section>
        {"\n\n    "}
        <section className={"about-mission-vision"}>
          {"\n      "}
          <div className={"mv-watermark"} aria-hidden={"true"}></div>
          {"\n\n      "}
          <div className={"mv-head reveal-up"}>
            {"\n        "}
            <span className={"section-eyebrow"}>{"Our Purpose"}</span>
            {"\n        "}
            <h2 className={"section-heading heading-lines"}>
              {"\n          "}
              <span className={"line-mask"}>
                <span className={"line-inner"}>
                  {"Building More Than Spaces"}
                </span>
              </span>
              {"\n        "}
            </h2>
            {"\n        "}
            <div className={"section-divider"} aria-hidden={"true"}>
              <span></span>
            </div>
            {"\n      "}
          </div>
          {"\n\n      "}
          <div className={"mv-grid"}>
            {"\n        "}
            <div className={"mv-panel reveal-up"}>
              {"\n          "}
              <span className={"mv-quote-mark"} aria-hidden={"true"}>
                {"“"}
              </span>
              {"\n          "}
              <span className={"mv-icon"} aria-hidden={"true"}>
                {"\n            "}
                <svg
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"1.3"}
                >
                  {"\n              "}
                  <path
                    d={
                      "M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"
                    }
                  ></path>
                  {"\n              "}
                  <circle cx={"12"} cy={"12"} r={"3"}></circle>
                  {"\n            "}
                </svg>
                {"\n          "}
              </span>
              {"\n          "}
              <span className={"mv-label"}>{"Our Vision"}</span>
              {"\n          "}
              <h3 className={"mv-headline"}>
                {"To Shape Better Ways Of Living"}
              </h3>
              {"\n          "}
              <p className={"mv-text"}>
                {
                  "To create thoughtfully planned spaces that elevate everyday life, inspire lasting\n            pride and continue to create value for generations to come."
                }
              </p>
              {"\n        "}
            </div>
            {"\n\n        "}
            <div className={"mv-divider"} aria-hidden={"true"}></div>
            {"\n\n        "}
            <div className={"mv-panel reveal-up"}>
              {"\n          "}
              <span className={"mv-quote-mark"} aria-hidden={"true"}>
                {"“"}
              </span>
              {"\n          "}
              <span className={"mv-icon"} aria-hidden={"true"}>
                {"\n            "}
                <svg
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"1.3"}
                >
                  {"\n              "}
                  <circle cx={"12"} cy={"12"} r={"8"}></circle>
                  {"\n              "}
                  <circle cx={"12"} cy={"12"} r={"2.6"}></circle>
                  {"\n              "}
                  <path d={"M12 3v3M12 18v3M3 12h3M18 12h3"}></path>
                  {"\n            "}
                </svg>
                {"\n          "}
              </span>
              {"\n          "}
              <span className={"mv-label"}>{"Our Mission"}</span>
              {"\n          "}
              <h3 className={"mv-headline"}>
                {"To Build With Purpose. Serve With Integrity."}
              </h3>
              {"\n          "}
              <p className={"mv-text"}>
                {
                  "To deliver quality spaces through thoughtful planning, transparent practices and\n            an unwavering commitment to the people who place their trust in us."
                }
              </p>
              {"\n        "}
            </div>
            {"\n      "}
          </div>
          {"\n    "}
        </section>
        {"\n\n    "}
        <section className={"core-values"}>
          {"\n      "}
          <div className={"about-section-head reveal-up"}>
            {"\n        "}
            <span className={"section-eyebrow"}>{"Built On CRAFT"}</span>
            {"\n        "}
            <h2 className={"section-heading heading-lines"}>
              {"\n          "}
              <span className={"line-mask"}>
                <span className={"line-inner"}>{"Our Core Values"}</span>
              </span>
              {"\n        "}
            </h2>
            {"\n        "}
            <div className={"section-divider"} aria-hidden={"true"}>
              <span></span>
            </div>
            {"\n      "}
          </div>
          {"\n\n      "}
          <div className={"values-grid reveal-up"}>
            {"\n        "}
            <div className={"value-card"}>
              {"\n          "}
              <span className={"value-letter"} aria-hidden={"true"}>
                {"C"}
              </span>
              {"\n          "}
              <h3 className={"value-title"}>{"Craftsmanship"}</h3>
              {"\n          "}
              <p className={"value-desc"}>
                {
                  "We believe every space deserves meticulous attention to detail. From thoughtful planning to precise execution, we bring together expertise and care to create homes built for enduring quality."
                }
              </p>
              {"\n        "}
            </div>
            {"\n\n        "}
            <div className={"value-card"}>
              {"\n          "}
              <span className={"value-letter"} aria-hidden={"true"}>
                {"R"}
              </span>
              {"\n          "}
              <h3 className={"value-title"}>{"Reliability"}</h3>
              {"\n          "}
              <p className={"value-desc"}>
                {
                  "We build relationships on promises kept. With consistency in quality, transparency in communication and commitment to timelines, we strive to be a developer our customers can confidently rely on."
                }
              </p>
              {"\n        "}
            </div>
            {"\n\n        "}
            <div className={"value-card"}>
              {"\n          "}
              <span className={"value-letter"} aria-hidden={"true"}>
                {"A"}
              </span>
              {"\n          "}
              <h3 className={"value-title"}>{"Assurance"}</h3>
              {"\n          "}
              <p className={"value-desc"}>
                {
                  "Every home we create carries our commitment to quality, safety and lasting value. We give our customers the confidence that their investment is backed by integrity at every step."
                }
              </p>
              {"\n        "}
            </div>
            {"\n\n        "}
            <div className={"value-card"}>
              {"\n          "}
              <span className={"value-letter"} aria-hidden={"true"}>
                {"F"}
              </span>
              {"\n          "}
              <h3 className={"value-title"}>{"Foresight"}</h3>
              {"\n          "}
              <p className={"value-desc"}>
                {
                  "We look beyond the present to create spaces prepared for the future. By understanding evolving lifestyles, locations and aspirations, we develop communities designed to remain relevant for generations."
                }
              </p>
              {"\n        "}
            </div>
            {"\n\n        "}
            <div className={"value-card"}>
              {"\n          "}
              <span className={"value-letter"} aria-hidden={"true"}>
                {"T"}
              </span>
              {"\n          "}
              <h3 className={"value-title"}>{"Trust"}</h3>
              {"\n          "}
              <p className={"value-desc"}>
                {
                  "Trust is the foundation of everything we build. We foster lasting relationships through honest practices, customer-first thinking and a commitment to delivering on what we promise."
                }
              </p>
              {"\n        "}
            </div>
            {"\n      "}
          </div>
          {"\n    "}
        </section>
        {"\n\n    "}
        <section className={"about-final-cta reveal-up"}>
          {"\n      "}
          <span className={"section-eyebrow"}>{"Let's Talk"}</span>
          {"\n      "}
          <h2 className={"section-heading heading-lines"}>
            {"\n        "}
            <span className={"line-mask"}>
              <span className={"line-inner"}>{"Your Dream Home"}</span>
            </span>
            {"\n        "}
            <span className={"line-mask"}>
              <span className={"line-inner"}>{"Begins With A Message"}</span>
            </span>
            {"\n      "}
          </h2>
          {"\n      "}
          <a href={"contact.html"} className={"about-cta is-inverted"}>
            {"\n        "}
            <span className={"about-cta-text"}>{"Get in Touch"}</span>
            {"\n        "}
            <svg
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.4"}
            >
              {"\n          "}
              <path d={"M5 12h14M13 6l6 6-6 6"}></path>
              {"\n        "}
            </svg>
            {"\n      "}
          </a>
          {"\n    "}
        </section>
        {"\n\n  "}
      </main>
      {"\n\n  "}
      <Footer />
      {"\n\n  "}
      {"\n  "}
      {"\n  "}
      {"\n  "}
      {"\n  "}
      {"\n  "}
      {"\n  "}
      {"\n\n\n\n"}
    </>
  );
}
