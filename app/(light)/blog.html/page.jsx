// Content, classes and DOM order preserved from blog.html.
import Header from "../../../components/Header";
import Footer from "../../../components/Footer";
export const metadata = {
  title: "Blogs | Vara Prasad Developers",
  description:
    "Stories, updates and insights from Vara Prasad Developers LLP on design, construction and life in Hyderabad.",
};
export default function Page() {
  return (
    <>
      <noscript>
        {"\n    "}
        <style
          dangerouslySetInnerHTML={{
            __html:
              "\n      .reveal-up,\n      .blog-card {\n        opacity: 1 !important;\n        transform: none !important;\n        animation: none !important;\n      }\n\n      .blog-card-lazy {\n        display: flex !important;\n      }\n\n      .blog-loader {\n        display: none !important;\n      }\n\n      .page-banner-bg {\n        transform: none !important;\n        animation: none !important;\n      }\n    ",
          }}
        />
        {"\n  "}
      </noscript>
      {"\n  "}
      <Header />
      {"\n\n  "}
      <main>
        {"\n\n    "}
        <section className={"page-banner page-banner-light"}>
          {"\n      "}
          <div
            className={"page-banner-bg"}
            style={{ backgroundImage: "url('assets/about_bg.jpeg')" }}
            aria-hidden={"true"}
          ></div>
          {"\n      "}
          <div className={"page-banner-wash"} aria-hidden={"true"}></div>
          {"\n\n      "}
          <div className={"page-banner-content reveal-up"}>
            {"\n        "}
            <span className={"page-banner-eyebrow"}>{"Our Journal"}</span>
            {"\n        "}
            <h1 className={"page-banner-title heading-lines"}>
              {"\n          "}
              <span className={"line-mask"}>
                <span className={"line-inner"}>{"The Varaprasad"}</span>
              </span>
              {"\n          "}
              <span className={"line-mask"}>
                <span className={"line-inner title-accent"}>{"Life"}</span>
              </span>
              {"\n        "}
            </h1>
            {"\n      "}
          </div>
          {"\n    "}
        </section>
        {"\n\n    "}
        <section className={"blog-listing"}>
          {"\n      "}
          <div className={"about-section-head reveal-up"}>
            {"\n        "}
            <span className={"section-eyebrow"}>{"Our Journal"}</span>
            {"\n        "}
            <h2 className={"section-heading heading-lines"}>
              {"\n          "}
              <span className={"line-mask"}>
                <span className={"line-inner"}>
                  {"Latest From "}
                  <br />
                  {"Vara Prasad Constructions"}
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
          <div className={"blog-grid"} id={"blogGrid"}>
            {"\n\n        "}
            <article className={"blog-card"}>
              {"\n          "}
              <a
                href={"blog/post.html?post=designing-for-hyderabads-climate"}
                className={"blog-card-media"}
              >
                {"\n            "}
                <img
                  src={"assets/completed.jpeg"}
                  alt={"A completed Vara Prasad villa exterior"}
                  loading={"lazy"}
                />
                {"\n          "}
              </a>
              {"\n          "}
              <div className={"blog-card-body"}>
                {"\n            "}
                <div className={"blog-card-meta"}>
                  {"\n              "}
                  <span className={"blog-card-tag"}>{"Design"}</span>
                  {"\n              "}
                  <span className={"blog-card-dot"} aria-hidden={"true"}></span>
                  {"\n              "}
                  <span className={"blog-card-date"}>{"12 Jan 2026"}</span>
                  {"\n            "}
                </div>
                {"\n            "}
                <h3 className={"blog-card-title"}>
                  {
                    "Designing for Hyderabad's Climate: Passive Cooling in Modern Villas"
                  }
                </h3>
                {"\n            "}
                <a
                  href={"blog/post.html?post=designing-for-hyderabads-climate"}
                  className={"blog-card-link"}
                >
                  {"\n              "}
                  <span>{"Read Article"}</span>
                  {"\n              "}
                  <svg
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.6"}
                  >
                    {"\n                "}
                    <path d={"M5 12h14M13 6l6 6-6 6"}></path>
                    {"\n              "}
                  </svg>
                  {"\n            "}
                </a>
                {"\n          "}
              </div>
              {"\n        "}
            </article>
            {"\n\n        "}
            <article className={"blog-card"}>
              {"\n          "}
              <a
                href={
                  "blog/post.html?post=inside-our-quality-assurance-process"
                }
                className={"blog-card-media"}
              >
                {"\n            "}
                <img
                  src={"assets/ongoing.jpeg"}
                  alt={"An ongoing Vara Prasad construction site"}
                  loading={"lazy"}
                />
                {"\n          "}
              </a>
              {"\n          "}
              <div className={"blog-card-body"}>
                {"\n            "}
                <div className={"blog-card-meta"}>
                  {"\n              "}
                  <span className={"blog-card-tag"}>{"Construction"}</span>
                  {"\n              "}
                  <span className={"blog-card-dot"} aria-hidden={"true"}></span>
                  {"\n              "}
                  <span className={"blog-card-date"}>{"05 Jan 2026"}</span>
                  {"\n            "}
                </div>
                {"\n            "}
                <h3 className={"blog-card-title"}>
                  {
                    "Inside Our Quality Assurance Process, From Foundation to Handover"
                  }
                </h3>
                {"\n            "}
                <a
                  href={
                    "blog/post.html?post=inside-our-quality-assurance-process"
                  }
                  className={"blog-card-link"}
                >
                  {"\n              "}
                  <span>{"Read Article"}</span>
                  {"\n              "}
                  <svg
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.6"}
                  >
                    {"\n                "}
                    <path d={"M5 12h14M13 6l6 6-6 6"}></path>
                    {"\n              "}
                  </svg>
                  {"\n            "}
                </a>
                {"\n          "}
              </div>
              {"\n        "}
            </article>
            {"\n\n        "}
            <article className={"blog-card"}>
              {"\n          "}
              <a
                href={"blog/banjara-hills-vs-jubilee-hills.html"}
                className={"blog-card-media"}
              >
                {"\n            "}
                <img
                  src={"assets/villas_bg.webp"}
                  alt={"A row of Vara Prasad villas at dusk"}
                  loading={"lazy"}
                />
                {"\n          "}
              </a>
              {"\n          "}
              <div className={"blog-card-body"}>
                {"\n            "}
                <div className={"blog-card-meta"}>
                  {"\n              "}
                  <span className={"blog-card-tag"}>{"Market Insights"}</span>
                  {"\n              "}
                  <span className={"blog-card-dot"} aria-hidden={"true"}></span>
                  {"\n              "}
                  <span className={"blog-card-date"}>{"28 Dec 2025"}</span>
                  {"\n            "}
                </div>
                {"\n            "}
                <h3 className={"blog-card-title"}>
                  {
                    "Banjara Hills vs. Jubilee Hills: Where Should You Invest in 2026?"
                  }
                </h3>
                {"\n            "}
                <a
                  href={"blog/banjara-hills-vs-jubilee-hills.html"}
                  className={"blog-card-link"}
                >
                  {"\n              "}
                  <span>{"Read Article"}</span>
                  {"\n              "}
                  <svg
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.6"}
                  >
                    {"\n                "}
                    <path d={"M5 12h14M13 6l6 6-6 6"}></path>
                    {"\n              "}
                  </svg>
                  {"\n            "}
                </a>
                {"\n          "}
              </div>
              {"\n        "}
            </article>
            {"\n\n        "}
            <article className={"blog-card"}>
              {"\n          "}
              <a
                href={"blog/post.html?post=rise-of-wellness-led-residences"}
                className={"blog-card-media"}
              >
                {"\n            "}
                <img
                  src={"assets/upcoming.jpeg"}
                  alt={"An upcoming Vara Prasad residential project"}
                  loading={"lazy"}
                />
                {"\n          "}
              </a>
              {"\n          "}
              <div className={"blog-card-body"}>
                {"\n            "}
                <div className={"blog-card-meta"}>
                  {"\n              "}
                  <span className={"blog-card-tag"}>{"Lifestyle"}</span>
                  {"\n              "}
                  <span className={"blog-card-dot"} aria-hidden={"true"}></span>
                  {"\n              "}
                  <span className={"blog-card-date"}>{"19 Dec 2025"}</span>
                  {"\n            "}
                </div>
                {"\n            "}
                <h3 className={"blog-card-title"}>
                  {"The Rise of Wellness-Led Residences in Urban India"}
                </h3>
                {"\n            "}
                <a
                  href={"blog/post.html?post=rise-of-wellness-led-residences"}
                  className={"blog-card-link"}
                >
                  {"\n              "}
                  <span>{"Read Article"}</span>
                  {"\n              "}
                  <svg
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.6"}
                  >
                    {"\n                "}
                    <path d={"M5 12h14M13 6l6 6-6 6"}></path>
                    {"\n              "}
                  </svg>
                  {"\n            "}
                </a>
                {"\n          "}
              </div>
              {"\n        "}
            </article>
            {"\n\n        "}
            <article className={"blog-card"}>
              {"\n          "}
              <a
                href={"blog/post.html?post=materials-that-matter"}
                className={"blog-card-media"}
              >
                {"\n            "}
                <img
                  src={"assets/contact_bg.jpeg"}
                  alt={"Interior finishing detail"}
                  loading={"lazy"}
                />
                {"\n          "}
              </a>
              {"\n          "}
              <div className={"blog-card-body"}>
                {"\n            "}
                <div className={"blog-card-meta"}>
                  {"\n              "}
                  <span className={"blog-card-tag"}>{"Construction"}</span>
                  {"\n              "}
                  <span className={"blog-card-dot"} aria-hidden={"true"}></span>
                  {"\n              "}
                  <span className={"blog-card-date"}>{"10 Dec 2025"}</span>
                  {"\n            "}
                </div>
                {"\n            "}
                <h3 className={"blog-card-title"}>
                  {"Materials That Matter: Why We Never Compromise on Quality"}
                </h3>
                {"\n            "}
                <a
                  href={"blog/post.html?post=materials-that-matter"}
                  className={"blog-card-link"}
                >
                  {"\n              "}
                  <span>{"Read Article"}</span>
                  {"\n              "}
                  <svg
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.6"}
                  >
                    {"\n                "}
                    <path d={"M5 12h14M13 6l6 6-6 6"}></path>
                    {"\n              "}
                  </svg>
                  {"\n            "}
                </a>
                {"\n          "}
              </div>
              {"\n        "}
            </article>
            {"\n\n        "}
            <article className={"blog-card"}>
              {"\n          "}
              <a
                href={
                  "blog/post.html?post=walkthrough-of-latest-completed-project"
                }
                className={"blog-card-media"}
              >
                {"\n            "}
                <img
                  src={"assets/villas_bg.webp"}
                  alt={"Srivari Meadows villas at Mokila, Hyderabad"}
                  loading={"lazy"}
                />
                {"\n          "}
              </a>
              {"\n          "}
              <div className={"blog-card-body"}>
                {"\n            "}
                <div className={"blog-card-meta"}>
                  {"\n              "}
                  <span className={"blog-card-tag"}>{"Projects"}</span>
                  {"\n              "}
                  <span className={"blog-card-dot"} aria-hidden={"true"}></span>
                  {"\n              "}
                  <span className={"blog-card-date"}>{"02 Dec 2025"}</span>
                  {"\n            "}
                </div>
                {"\n            "}
                <h3 className={"blog-card-title"}>
                  {"A Walkthrough of Our Latest Completed Project"}
                </h3>
                {"\n            "}
                <a
                  href={
                    "blog/post.html?post=walkthrough-of-latest-completed-project"
                  }
                  className={"blog-card-link"}
                >
                  {"\n              "}
                  <span>{"Read Article"}</span>
                  {"\n              "}
                  <svg
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.6"}
                  >
                    {"\n                "}
                    <path d={"M5 12h14M13 6l6 6-6 6"}></path>
                    {"\n              "}
                  </svg>
                  {"\n            "}
                </a>
                {"\n          "}
              </div>
              {"\n        "}
            </article>
            {"\n\n        "}
            <article className={"blog-card blog-card-lazy"}>
              {"\n          "}
              <a
                href={"blog/post.html?post=questions-before-buying-first-villa"}
                className={"blog-card-media"}
              >
                {"\n            "}
                <img
                  src={"assets/about_bg.jpeg"}
                  alt={"A bright, minimal Vara Prasad interior"}
                  loading={"lazy"}
                />
                {"\n          "}
              </a>
              {"\n          "}
              <div className={"blog-card-body"}>
                {"\n            "}
                <div className={"blog-card-meta"}>
                  {"\n              "}
                  <span className={"blog-card-tag"}>{"Buyer's Guide"}</span>
                  {"\n              "}
                  <span className={"blog-card-dot"} aria-hidden={"true"}></span>
                  {"\n              "}
                  <span className={"blog-card-date"}>{"24 Nov 2025"}</span>
                  {"\n            "}
                </div>
                {"\n            "}
                <h3 className={"blog-card-title"}>
                  {"5 Questions to Ask Before Buying Your First Villa"}
                </h3>
                {"\n            "}
                <a
                  href={
                    "blog/post.html?post=questions-before-buying-first-villa"
                  }
                  className={"blog-card-link"}
                >
                  {"\n              "}
                  <span>{"Read Article"}</span>
                  {"\n              "}
                  <svg
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.6"}
                  >
                    {"\n                "}
                    <path d={"M5 12h14M13 6l6 6-6 6"}></path>
                    {"\n              "}
                  </svg>
                  {"\n            "}
                </a>
                {"\n          "}
              </div>
              {"\n        "}
            </article>
            {"\n\n        "}
            <article className={"blog-card blog-card-lazy"}>
              {"\n          "}
              <a
                href={"blog/post.html?post=sustainable-landscaping"}
                className={"blog-card-media"}
              >
                {"\n            "}
                <img
                  src={"assets/completed.jpeg"}
                  alt={"Landscaped gardens at a Vara Prasad community"}
                  loading={"lazy"}
                />
                {"\n          "}
              </a>
              {"\n          "}
              <div className={"blog-card-body"}>
                {"\n            "}
                <div className={"blog-card-meta"}>
                  {"\n              "}
                  <span className={"blog-card-tag"}>{"Design"}</span>
                  {"\n              "}
                  <span className={"blog-card-dot"} aria-hidden={"true"}></span>
                  {"\n              "}
                  <span className={"blog-card-date"}>{"15 Nov 2025"}</span>
                  {"\n            "}
                </div>
                {"\n            "}
                <h3 className={"blog-card-title"}>
                  {"Sustainable Landscaping: Bringing Nature Into Every Home"}
                </h3>
                {"\n            "}
                <a
                  href={"blog/post.html?post=sustainable-landscaping"}
                  className={"blog-card-link"}
                >
                  {"\n              "}
                  <span>{"Read Article"}</span>
                  {"\n              "}
                  <svg
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.6"}
                  >
                    {"\n                "}
                    <path d={"M5 12h14M13 6l6 6-6 6"}></path>
                    {"\n              "}
                  </svg>
                  {"\n            "}
                </a>
                {"\n          "}
              </div>
              {"\n        "}
            </article>
            {"\n\n        "}
            <article className={"blog-card blog-card-lazy"}>
              {"\n          "}
              <a
                href={"blog/post.html?post=understanding-rera"}
                className={"blog-card-media"}
              >
                {"\n            "}
                <img
                  src={"assets/ongoing.jpeg"}
                  alt={"Construction documentation at a Vara Prasad site"}
                  loading={"lazy"}
                />
                {"\n          "}
              </a>
              {"\n          "}
              <div className={"blog-card-body"}>
                {"\n            "}
                <div className={"blog-card-meta"}>
                  {"\n              "}
                  <span className={"blog-card-tag"}>{"Market Insights"}</span>
                  {"\n              "}
                  <span className={"blog-card-dot"} aria-hidden={"true"}></span>
                  {"\n              "}
                  <span className={"blog-card-date"}>{"06 Nov 2025"}</span>
                  {"\n            "}
                </div>
                {"\n            "}
                <h3 className={"blog-card-title"}>
                  {
                    "Understanding RERA: What Every Hyderabad Homebuyer Should Know"
                  }
                </h3>
                {"\n            "}
                <a
                  href={"blog/post.html?post=understanding-rera"}
                  className={"blog-card-link"}
                >
                  {"\n              "}
                  <span>{"Read Article"}</span>
                  {"\n              "}
                  <svg
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.6"}
                  >
                    {"\n                "}
                    <path d={"M5 12h14M13 6l6 6-6 6"}></path>
                    {"\n              "}
                  </svg>
                  {"\n            "}
                </a>
                {"\n          "}
              </div>
              {"\n        "}
            </article>
            {"\n\n      "}
          </div>
          {"\n\n      "}
          <div
            className={"blog-sentinel"}
            id={"blogSentinel"}
            aria-hidden={"true"}
          ></div>
          {"\n\n      "}
          <div className={"blog-loader"} id={"blogLoader"} aria-hidden={"true"}>
            {"\n        "}
            <span className={"blog-loader-dot"}></span>
            {"\n        "}
            <span className={"blog-loader-dot"}></span>
            {"\n        "}
            <span className={"blog-loader-dot"}></span>
            {"\n      "}
          </div>
          {"\n\n    "}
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
