// Content, classes and DOM order preserved from index.html.
import Header from "../../components/Header";
import Footer from "../../components/Footer";
export const metadata = {
  title:
    "Vara Prasad Constructions | Majestic Homes, Designed For The City's Best",
};
export default function Page() {
  return (
    <>
      <link
        rel={"preload"}
        as={"image"}
        href={"assets/banners/Vara_banner_one.jpg"}
        media={"(min-width: 768px)"}
        fetchPriority={"high"}
      />
      <link
        rel={"preload"}
        as={"image"}
        href={"assets/banners/Vara_banner_one_mb.jpg"}
        media={"(max-width: 767px)"}
        fetchPriority={"high"}
      />
      <noscript>
        {"\n    "}
        <style
          dangerouslySetInnerHTML={{
            __html:
              "\n      #preloader {\n        display: none;\n      }\n\n      .hero-slider,\n      .villas-heading,\n      .line-inner,\n      .projects-media,\n      .projects-eyebrow,\n      .projects-divider,\n      .projects-copy,\n      .projects-tab,\n      .projects-cta,\n      .contact-features,\n      .contact-info,\n      .contact-form {\n        opacity: 1 !important;\n        transform: none !important;\n        animation: none !important;\n      }\n    ",
          }}
        />
        {"\n  "}
      </noscript>
      {"\n  "}
      <div className={"preloader"} id={"preloader"}>
        {"\n    "}
        <div className={"preloader-mark"}>
          {"\n      "}
          <img
            src={"assets/vp_cons_images.png"}
            alt={"Vara Prasad Developers LLP"}
            className={"preloader-logo"}
          />
          {"\n    "}
        </div>
        {"\n  "}
      </div>
      {"\n\n  "}
      <Header />
      {"\n\n  "}
      <div className={"hero"} id={"hero"}>
        {"\n    "}
        <div
          className={"hero-slider"}
          id={"heroSlider"}
          role={"region"}
          aria-roledescription={"carousel"}
          aria-label={"Featured projects"}
        >
          {"\n\n      "}
          <div className={"hero-slide hero-slide-1 is-active"}></div>
          {"\n      "}
          <div className={"hero-slide hero-slide-2"}></div>
          {"\n      "}
          <div className={"hero-slide hero-slide-3"}></div>
          {"\n    "}
        </div>
        {"\n    "}
        <div className={"hero-wash"}></div>
        {"\n\n    "}
        <div className={"hero-content"}>
          {"\n      "}
          <h1 className={"hero-headline"}>
            {"\n        "}
            <span className={"line-mask"}>
              <span className={"line-inner"}>{"Majestic Homes,"}</span>
            </span>
            {"\n        "}
            <span className={"line-mask"}>
              <span className={"line-inner"}>
                {"Designed For The City’s Best."}
              </span>
            </span>
            {"\n      "}
          </h1>
          {"\n      "}
          <p className={"hero-tagline"} hidden={true}>
            {"\n        "}
            <span className={"line-mask"}>
              <span className={"line-inner"}></span>
            </span>
            {"\n      "}
          </p>
          {"\n    "}
        </div>
        {"\n\n    "}
        <div className={"hero-slider-ui"} id={"heroSliderUi"}>
          {"\n      "}
          <button
            className={"hero-arrow"}
            id={"heroPrev"}
            aria-label={"Previous slide"}
          >
            {"\n        "}
            <svg
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.3"}
            >
              <path d={"M15 5l-7 7 7 7"}></path>
            </svg>
            {"\n      "}
          </button>
          {"\n      "}
          <div className={"hero-counter"} aria-live={"off"}>
            <b id={"heroCurrent"}>{"01"}</b> <span>{"/ 03"}</span>
          </div>
          {"\n      "}
          <div className={"hero-dots"} id={"heroDots"}>
            {"\n        "}
            <button
              className={"hero-dot is-active"}
              aria-label={"Go to slide 1"}
            ></button>
            {"\n        "}
            <button
              className={"hero-dot"}
              aria-label={"Go to slide 2"}
            ></button>
            {"\n        "}
            <button
              className={"hero-dot"}
              aria-label={"Go to slide 3"}
            ></button>
            {"\n      "}
          </div>
          {"\n      "}
          <button
            className={"hero-arrow"}
            id={"heroNext"}
            aria-label={"Next slide"}
          >
            {"\n        "}
            <svg
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.3"}
            >
              <path d={"M9 5l7 7-7 7"}></path>
            </svg>
            {"\n      "}
          </button>
          {"\n    "}
        </div>
        {"\n    "}
        <button className={"scroll-down"} aria-label={"Scroll down"}>
          {"\n      "}
          <svg
            className={"scroll-arrow"}
            viewBox={"0 0 24 24"}
            fill={"none"}
            stroke={"currentColor"}
            strokeWidth={"1.4"}
            aria-hidden={"true"}
          >
            <path d={"M12 5v14M6 13l6 6 6-6"}></path>
          </svg>
          {"\n    "}
        </button>
        {"\n\n    "}
        <div className={"cookie-banner"} id={"cookieBanner"}>
          {"\n      "}
          <p>{"This site collects cookies."}</p>
          {"\n      "}
          <button id={"cookieAccept"}>{"ACCEPT"}</button>
          {"\n    "}
        </div>
        {"\n\n  "}
      </div>
      {"\n\n  "}
      <section className={"about-section header-light-trigger"} id={"about"}>
        {"\n    "}
        <div className={"about-centered"}>
          {"\n      "}
          <span className={"about-eyebrow"}>{"About Us"}</span>
          {"\n\n      "}
          <p className={"about-statement"}>
            {
              "Vara Prasad Constructions is a Hyderabad-based real estate development and construction company with a legacy spanning over 25 years. Guided by the forward-thinking vision of Mr. R.V.S. Vara Prasad, we have grown to become one of the region’s most recognised and trusted names in the industry, built on a foundation of integrity, quality and enduring customer relationships."
            }
          </p>
          {"\n\n      "}
          <a href={"about.html"} className={"about-cta"}>
            {"\n        "}
            <span className={"about-cta-text"}>{"Discover Our Story"}</span>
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
        </div>
        {"\n  "}
      </section>
      {"\n\n\n\n  "}
      <section className={"projects-section"} id={"projects"}>
        {"\n    "}
        <div className={"projects-media"}>
          {"\n      "}
          {"\n      "}
          <div
            className={"projects-media-img is-active"}
            data-status={"ongoing"}
            style={{ backgroundImage: "url('./assets/villas_bg.webp')" }}
          ></div>
          {"\n      "}
          <div
            className={"projects-media-img"}
            data-status={"upcoming"}
            style={{ backgroundImage: "url('./assets/laurels-image.jpg')" }}
          ></div>
          {"\n      "}
          <div
            className={"projects-media-img"}
            data-status={"completed"}
            style={{
              backgroundImage: "url('./assets/aishwarya-pride-project.png')",
            }}
          ></div>
          {"\n    "}
        </div>
        {"\n\n    "}
        <div className={"projects-info"}>
          {"\n      "}
          <span className={"projects-eyebrow"}>{"Our Projects"}</span>
          {"\n      "}
          <h2 className={"projects-heading"}>
            {"\n        "}
            <span className={"line-mask"}>
              <span className={"line-inner"}>{"Experience Spaces"}</span>
            </span>
            {"\n        "}
            <span className={"line-mask"}>
              <span className={"line-inner"}>{"Crafted to Perfection"}</span>
            </span>
            {"\n      "}
          </h2>
          {"\n\n      "}
          <div className={"projects-divider"} aria-hidden={"true"}>
            <span></span>
          </div>
          {"\n\n      "}
          <p className={"projects-copy"}>
            {
              "From thoughtfully planned residences to landmark developments, our projects reflect a\n        legacy of quality, trust and attention to detail. Each one is envisioned with a clear purpose — to create\n        well-crafted spaces that not only meet the needs of today, but continue to add value to the lives they become a\n        part of."
            }
          </p>
          {"\n\n      "}
          <div className={"projects-tabs"} id={"projectsTabs"}>
            {"\n        "}
            <a
              href={"projects.html#ongoing"}
              className={"projects-tab is-active"}
              data-status={"ongoing"}
            >
              {"\n          "}
              <span className={"projects-tab-text"}>
                {"\n            "}
                <span className={"projects-tab-title"}>
                  {"Ongoing Projects"}
                </span>
                {"\n            "}
                <span className={"projects-tab-sub"}>
                  {"Srivari Meadows · Muthyapaga Icon"}
                </span>
                {"\n          "}
              </span>
              {"\n        "}
            </a>
            {"\n\n        "}
            <a
              href={"projects.html#upcoming"}
              className={"projects-tab"}
              data-status={"upcoming"}
            >
              {"\n          "}
              <span className={"projects-tab-text"}>
                {"\n            "}
                <span className={"projects-tab-title"}>
                  {"Upcoming Projects"}
                </span>
                {"\n            "}
                <span className={"projects-tab-sub"}>
                  {"The Laurels · Srivari Avenues · Srivari Residences"}
                </span>
                {"\n          "}
              </span>
              {"\n        "}
            </a>
            {"\n\n        "}
            <a
              href={"projects.html#completed"}
              className={"projects-tab"}
              data-status={"completed"}
            >
              {"\n          "}
              <span className={"projects-tab-text"}>
                {"\n            "}
                <span className={"projects-tab-title"}>
                  {"Completed Projects"}
                </span>
                {"\n            "}
                <span className={"projects-tab-sub"}>
                  {"Aishwarya Pride · GVC Square"}
                </span>
                {"\n          "}
              </span>
              {"\n        "}
            </a>
            {"\n      "}
          </div>
          {"\n\n      "}
          <a href={"projects.html"} className={"projects-cta"}>
            {"\n        "}
            <span className={"projects-cta-text"}>{"View All Projects"}</span>
            {"\n        "}
            <span className={"projects-cta-line"} aria-hidden={"true"}></span>
            {"\n      "}
          </a>
          {"\n    "}
        </div>
        {"\n  "}
      </section>
      {"\n\n  "}
      <section className={"why-choose"} id={"why-choose"}>
        {"\n    "}
        <div className={"about-section-head reveal-up"}>
          {"\n      "}
          <span className={"section-eyebrow"}>{"Why Choose Us"}</span>
          {"\n      "}
          <h2 className={"section-heading heading-lines"}>
            {"\n        "}
            <span className={"line-mask"}>
              <span className={"line-inner"}>{"What Sets Us Apart"}</span>
            </span>
            {"\n      "}
          </h2>
          {"\n      "}
          <div className={"section-divider"} aria-hidden={"true"}>
            <span></span>
          </div>
          {"\n    "}
        </div>
        {"\n\n    "}
        <div className={"why-grid reveal-up"}>
          {"\n      "}
          <div className={"why-card"}>
            {"\n        "}
            <span className={"why-icon"} aria-hidden={"true"}>
              {"\n          "}
              <svg
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"1.3"}
              >
                {"\n            "}
                <path
                  d={"M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"}
                ></path>
                {"\n            "}
                <circle cx={"12"} cy={"9.5"} r={"2.4"}></circle>
                {"\n          "}
              </svg>
              {"\n        "}
            </span>
            {"\n        "}
            <h3 className={"why-title"}>{"Prime Locations"}</h3>
            {"\n        "}
            <p className={"why-desc"}>
              {
                "Carefully chosen locations that keep you connected to what matters."
              }
            </p>
            {"\n      "}
          </div>
          {"\n\n      "}
          <div className={"why-card"}>
            {"\n        "}
            <span className={"why-icon"} aria-hidden={"true"}>
              {"\n          "}
              <svg
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"1.3"}
              >
                {"\n            "}
                <path d={"M12 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"}></path>
                {"\n            "}
                <path
                  d={
                    "M12 12c0-3.5 1.8-6 4.5-6M12 12c0-3.5-1.8-6-4.5-6M12 12c3.5 0 6 1.8 6 4.5M12 12c-3.5 0-6 1.8-6 4.5M12 12c0 3.5-1.8 6-4.5 6M12 12c0 3.5 1.8 6 4.5 6M12 12c3.5 0 6-1.8 6-4.5M12 12c-3.5 0-6-1.8-6-4.5"
                  }
                ></path>
                {"\n          "}
              </svg>
              {"\n        "}
            </span>
            {"\n        "}
            <h3 className={"why-title"}>{"Thoughtful Design"}</h3>
            {"\n        "}
            <p className={"why-desc"}>
              {
                "Spaces designed with elegance, functionality and purpose in mind."
              }
            </p>
            {"\n      "}
          </div>
          {"\n\n      "}
          <div className={"why-card"}>
            {"\n        "}
            <span className={"why-icon"} aria-hidden={"true"}>
              {"\n          "}
              <svg
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"1.3"}
              >
                {"\n            "}
                <path d={"M3 8l4 3 5-6 5 6 4-3-2 10H5L3 8z"}></path>
                {"\n            "}
                <path d={"M7 21h10"}></path>
                {"\n          "}
              </svg>
              {"\n        "}
            </span>
            {"\n        "}
            <h3 className={"why-title"}>{"Premium Quality"}</h3>
            {"\n        "}
            <p className={"why-desc"}>
              {
                "Superior materials and craftsmanship, built to lasting standards."
              }
            </p>
            {"\n      "}
          </div>
          {"\n\n      "}
          <div className={"why-card"}>
            {"\n        "}
            <span className={"why-icon"} aria-hidden={"true"}>
              {"\n          "}
              <svg
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"1.3"}
              >
                {"\n            "}
                <path
                  d={"M12 3l7 3v5c0 4.5-2.9 7.9-7 10-4.1-2.1-7-5.5-7-10V6l7-3z"}
                ></path>
                {"\n            "}
                <path
                  d={
                    "M12 9.5a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0-3.2zM12 12.7v3.3"
                  }
                ></path>
                {"\n          "}
              </svg>
              {"\n        "}
            </span>
            {"\n        "}
            <h3 className={"why-title"}>{"Trust & Transparency"}</h3>
            {"\n        "}
            <p className={"why-desc"}>
              {
                "Honest commitments, clear communication and dependable delivery."
              }
            </p>
            {"\n      "}
          </div>
          {"\n    "}
        </div>
        {"\n  "}
      </section>
      {"\n\n  "}
      {"\n  "}
      {"\n\n  "}
      <section className={"villas-section"} id={"villas"}>
        {"\n    "}
        <div
          className={"villas-bg"}
          style={{ backgroundImage: "url('assets/villas_bg.webp')" }}
        ></div>
        {"\n    "}
        <div className={"villas-wash"}></div>
        {"\n    "}
        <div className={"villas-content"}>
          {"\n      "}
          <h2 className={"villas-heading"}>
            {"Designed For The Life You Envision"}
          </h2>
          {"\n    "}
        </div>
        {"\n  "}
      </section>
      {"\n\n  "}
      <section className={"contact-section"} id={"contact"}>
        {"\n    "}
        <div className={"contact-main"}>
          {"\n\n      "}
          <div
            className={"contact-main-bg"}
            style={{
              backgroundImage: "url('./assets/contact_bg.jpeg')",
              backgroundAttachment: "fixed",
            }}
            aria-hidden={"true"}
          ></div>
          {"\n\n      "}
          <div className={"container"}>
            {"\n        "}
            <div className={"row"}>
              {"\n          "}
              <div className={"col-lg-6"}>
                {"\n            "}
                <div className={"contact-info"}>
                  {"\n              "}
                  <h2 className={"contact-heading"}>
                    {"Your Dream Home "}
                    <span className={"contact-heading-accent"}>
                      {"Begins With A Message"}
                    </span>
                  </h2>
                  {"\n\n              "}
                  <ul className={"contact-details"}>
                    {"\n                "}
                    <li className={"contact-detail"}>
                      {"\n                  "}
                      <span
                        className={"contact-detail-icon"}
                        aria-hidden={"true"}
                      >
                        {"\n                    "}
                        <svg
                          viewBox={"0 0 24 24"}
                          fill={"none"}
                          stroke={"currentColor"}
                          strokeWidth={"1.4"}
                        >
                          {"\n                      "}
                          <path
                            d={
                              "M4.5 4.5c1.5-1 3-1 4 .3l1.3 2.1c.6.9.4 2-.4 2.7l-1 .9c.7 2 2.3 3.6 4.3 4.3l.9-1c.7-.8 1.8-1 2.7-.4l2.1 1.3c1.3 1 1.3 2.5.3 4-1.1 1.6-3 2.3-4.8 1.7C8.9 18.9 5.1 15.1 3.6 10c-.6-1.8.1-3.7 1.7-4.8z"
                            }
                          ></path>
                          {"\n                    "}
                        </svg>
                        {"\n                  "}
                      </span>
                      {"\n                  "}
                      <a href={"tel:+919848611388"}>{"+91 98486 11388"}</a>
                      {"\n                "}
                    </li>
                    {"\n                "}
                    <li className={"contact-detail"}>
                      {"\n                  "}
                      <span
                        className={"contact-detail-icon"}
                        aria-hidden={"true"}
                      >
                        {"\n                    "}
                        <svg
                          viewBox={"0 0 24 24"}
                          fill={"none"}
                          stroke={"currentColor"}
                          strokeWidth={"1.4"}
                        >
                          {"\n                      "}
                          <rect
                            x={"3"}
                            y={"5"}
                            width={"18"}
                            height={"14"}
                            rx={"2"}
                          ></rect>
                          {"\n                      "}
                          <path d={"m4 6.5 8 6 8-6"}></path>
                          {"\n                    "}
                        </svg>
                        {"\n                  "}
                      </span>
                      {"\n                  "}
                      <a href={"mailto:varaprasadconstructions@gmail.com"}>
                        {"varaprasadconstructions"}
                        <wbr />
                        {"@gmail.com\n"}
                      </a>
                      {"\n                "}
                    </li>
                    {"\n                "}
                    <li className={"contact-detail"}>
                      {"\n                  "}
                      <span
                        className={"contact-detail-icon"}
                        aria-hidden={"true"}
                      >
                        {"\n                    "}
                        <svg
                          viewBox={"0 0 24 24"}
                          fill={"none"}
                          stroke={"currentColor"}
                          strokeWidth={"1.4"}
                        >
                          {"\n                      "}
                          <path
                            d={
                              "M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"
                            }
                          ></path>
                          {"\n                      "}
                          <circle cx={"12"} cy={"9.5"} r={"2.4"}></circle>
                          {"\n                    "}
                        </svg>
                        {"\n                  "}
                      </span>
                      {"\n                  "}
                      <span>
                        {
                          "401, Anushka Trendz, Road No.14,  Banjara Hills, Hyderabad – 500034."
                        }
                      </span>
                      {"\n                "}
                    </li>
                    {"\n              "}
                  </ul>
                  {"\n            "}
                </div>
                {"\n          "}
              </div>
              {"\n          "}
              <div className={"col-lg-6"}>
                {"\n            "}
                <form className={"contact-form"} id={"contactForm"}>
                  {"\n              "}
                  <input
                    type={"text"}
                    name={"name"}
                    className={"contact-input"}
                    placeholder={"Name"}
                    autoComplete={"name"}
                    maxLength={"60"}
                    required={true}
                  />
                  {"\n              "}
                  <input
                    type={"tel"}
                    name={"phone"}
                    className={"contact-input"}
                    placeholder={"Number"}
                    autoComplete={"tel"}
                    maxLength={"16"}
                    required={true}
                  />
                  {"\n              "}
                  <input
                    type={"email"}
                    name={"email"}
                    className={"contact-input"}
                    placeholder={"Email"}
                    autoComplete={"email"}
                    maxLength={"100"}
                    required={true}
                  />
                  {"\n              "}
                  <textarea
                    name={"message"}
                    className={"contact-input contact-textarea"}
                    placeholder={"Message"}
                    rows={"4"}
                    maxLength={"2000"}
                    required={true}
                  ></textarea>
                  {"\n              "}
                  <label className={"form-consent"} htmlFor={"contactConsent"}>
                    {"\n                "}
                    <input
                      type={"checkbox"}
                      id={"contactConsent"}
                      name={"consent"}
                      className={"form-consent-input"}
                      defaultValue={"yes"}
                      defaultChecked={true}
                      required={true}
                    />
                    {"\n                "}
                    <span className={"form-consent-text"}>
                      {
                        "I authorise Vara Prasad Constructions & its representatives to contact me with updates and notifications via Email/SMS/WhatsApp/Call. This will override DND/NDNC. "
                      }
                      <a
                        href={"privacy-policy.html"}
                        target={"_blank"}
                        rel={"noopener"}
                      >
                        {"Privacy Policy"}
                      </a>
                    </span>
                    {"\n              "}
                  </label>
                  {"\n              "}
                  <input
                    type={"text"}
                    name={"website"}
                    className={"enq-hp"}
                    tabIndex={"-1"}
                    autoComplete={"off"}
                    aria-hidden={"true"}
                  />
                  {"\n              "}
                  <button type={"submit"} className={"contact-submit"}>
                    {"\n                "}
                    <span>{"Send Message"}</span>
                    {"\n                "}
                    <svg
                      viewBox={"0 0 24 24"}
                      fill={"none"}
                      stroke={"currentColor"}
                      strokeWidth={"1.6"}
                    >
                      {"\n                  "}
                      <path d={"M5 12h14M13 6l6 6-6 6"}></path>
                      {"\n                "}
                    </svg>
                    {"\n              "}
                  </button>
                  {"\n              "}
                  <p
                    className={"enq-form-error"}
                    role={"alert"}
                    hidden={true}
                  ></p>
                  {"\n            "}
                </form>
                {"\n          "}
              </div>
              {"\n        "}
            </div>
            {"\n      "}
          </div>
          {"\n\n    "}
        </div>
        {"\n  "}
      </section>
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
