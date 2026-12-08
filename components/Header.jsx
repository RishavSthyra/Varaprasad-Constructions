// Migrated from js/navvp.js; rendered on the server.
export default function Header() {
  return (
    <>
      {"\n"}
      <header className={"site-header"}>
        {"\n  "}
        <div className={"header-left"}>
          {"\n    "}
          <button
            className={"menu-btn"}
            id={"menuBtn"}
            aria-label={"Open menu"}
            aria-expanded={"false"}
          >
            {"\n      "}
            <span className={"bars"}>
              <i></i>
              <i></i>
              <i></i>
            </span>
            {"\n      "}
            <span className={"menu-label"}></span>
            {"\n    "}
          </button>
          {"\n  "}
        </div>
        {"\n\n  "}
        <a href={"/index.html"} className={"brand"}>
          {"\n    "}
          <img
            src={"/assets/vp_cons_images.png"}
            alt={"Vara Prasad Developers LLP"}
            className={"brand-logo brand-logo-full"}
          />
          {"\n    "}
          <img
            src={"/assets/vp-b-cons-images.png"}
            alt={"Vara Prasad Developers LLP"}
            className={"brand-logo brand-logo-symbol"}
          />
          {"\n  "}
        </a>
        {"\n\n  "}
        <div className={"header-right"}>
          {"\n    "}
          <a href={"/about.html"} className={"nav-link nav-link-inline"}>
            {"\n      "}
            <span className={"link-mask"}>
              <span className={"link-line"}>{"About Us"}</span>
              <span className={"link-line"} aria-hidden={"true"}>
                {"About Us"}
              </span>
            </span>
            {"\n    "}
          </a>
          {"\n    "}
          <a href={"/projects.html"} className={"nav-link nav-link-inline"}>
            {"\n      "}
            <span className={"link-mask"}>
              <span className={"link-line"}>{"Projects"}</span>
              <span className={"link-line"} aria-hidden={"true"}>
                {"Projects"}
              </span>
            </span>
            {"\n    "}
          </a>
          {"\n    "}
          <a
            href={"/index.html#why-choose"}
            className={"nav-link nav-link-inline"}
          >
            {"\n      "}
            <span className={"link-mask"}>
              <span className={"link-line"}>{"Why Choose Us"}</span>
              <span className={"link-line"} aria-hidden={"true"}>
                {"Why Choose Us"}
              </span>
            </span>
            {"\n    "}
          </a>
          {"\n    "}
          <a href={"/blog.html"} className={"nav-link nav-link-inline"}>
            {"\n      "}
            <span className={"link-mask"}>
              <span className={"link-line"}>{"Blogs"}</span>
              <span className={"link-line"} aria-hidden={"true"}>
                {"Blogs"}
              </span>
            </span>
            {"\n    "}
          </a>
          {"\n    "}
          <a href={"/contact.html"} className={"nav-link nav-link-inline"}>
            {"\n      "}
            <span className={"link-mask"}>
              <span className={"link-line"}>{"Contact Us"}</span>
              <span className={"link-line"} aria-hidden={"true"}>
                {"Contact Us"}
              </span>
            </span>
            {"\n    "}
          </a>
          {"\n  "}
        </div>
        {"\n"}
      </header>
      {"\n\n"}
      <div className={"menu-overlay"} id={"menuOverlay"} aria-hidden={"true"}>
        {"\n  "}
        <div className={"menu-panel"}>
          {"\n    "}
          <nav className={"menu-links"}>
            {"\n      "}
            <a
              href={"/about.html"}
              className={"menu-link nav-link is-active"}
              data-index={"0"}
            >
              {"\n        "}
              <span className={"line-mask"}>
                <span className={"line-inner"}>{"About Us"}</span>
              </span>
              {"\n        "}
              <span
                className={"menu-thumb"}
                style={{ backgroundImage: "url('/assets/villas_bg.webp')" }}
              ></span>
              {"\n      "}
            </a>
            {"\n      "}
            <a
              href={"/projects.html"}
              className={"menu-link nav-link"}
              data-index={"1"}
            >
              {"\n        "}
              <span className={"line-mask"}>
                <span className={"line-inner"}>{"Projects"}</span>
              </span>
              {"\n        "}
              <span
                className={"menu-thumb"}
                style={{
                  backgroundImage: "url('/assets/laurels-project.webp')",
                }}
              ></span>
              {"\n      "}
            </a>
            {"\n      "}
            <a
              href={"/index.html#why-choose"}
              className={"menu-link nav-link"}
              data-index={"2"}
            >
              {"\n        "}
              <span className={"line-mask"}>
                <span className={"line-inner"}>{"Why Choose Us"}</span>
              </span>
              {"\n        "}
              <span
                className={"menu-thumb"}
                style={{ backgroundImage: "url('/assets/laurels-image.jpg')" }}
              ></span>
              {"\n      "}
            </a>
            {"\n      "}
            <a
              href={"/blog.html"}
              className={"menu-link nav-link"}
              data-index={"3"}
            >
              {"\n        "}
              <span className={"line-mask"}>
                <span className={"line-inner"}>{"Blogs"}</span>
              </span>
              {"\n        "}
              <span
                className={"menu-thumb"}
                style={{
                  backgroundImage: "url('/assets/aishwarya-pride-project.png')",
                }}
              ></span>
              {"\n      "}
            </a>
            {"\n      "}
            <a
              href={"/contact.html"}
              className={"menu-link nav-link"}
              data-index={"4"}
            >
              {"\n        "}
              <span className={"line-mask"}>
                <span className={"line-inner"}>{"Contact"}</span>
              </span>
              {"\n        "}
              <span
                className={"menu-thumb"}
                style={{ backgroundImage: "url('/assets/icon-project.jpg')" }}
              ></span>
              {"\n      "}
            </a>
            {"\n    "}
          </nav>
          {"\n\n    "}
          <div className={"menu-contact"}>
            {"\n      "}
            <a href={"tel:+919848611388"} className={"menu-contact-link"}>
              {"+91 98486 11388"}
            </a>
            {"\n      "}
            <a
              href={"mailto:varaprasadconstructions@gmail.com"}
              className={"menu-contact-link"}
            >
              {"varaprasadconstructions@gmail.com"}
            </a>
            {"\n\n      "}
            <div className={"menu-social"}>
              {"\n        "}
              <a
                href={"https://www.facebook.com/profile.php?id=61595890554089"}
                className={"menu-social-link"}
                aria-label={"Facebook"}
                target={"_blank"}
                rel={"noopener"}
              >
                {"\n          "}
                <svg
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"1.6"}
                  strokeLinecap={"round"}
                  strokeLinejoin={"round"}
                >
                  {"\n            "}
                  <path
                    d={
                      "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"
                    }
                  ></path>
                  {"\n          "}
                </svg>
                {"\n        "}
              </a>
              {"\n        "}
              <a
                href={"https://www.instagram.com/varaprasad.constructions"}
                className={"menu-social-link"}
                aria-label={"Instagram"}
                target={"_blank"}
                rel={"noopener"}
              >
                {"\n          "}
                <svg
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"1.6"}
                  strokeLinecap={"round"}
                  strokeLinejoin={"round"}
                >
                  {"\n            "}
                  <rect
                    x={"2"}
                    y={"2"}
                    width={"20"}
                    height={"20"}
                    rx={"5"}
                  ></rect>
                  {"\n            "}
                  <path
                    d={"M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"}
                  ></path>
                  {"\n            "}
                  <line x1={"17.5"} y1={"6.5"} x2={"17.51"} y2={"6.5"}></line>
                  {"\n          "}
                </svg>
                {"\n        "}
              </a>
              {"\n        "}
              <a
                href={
                  "https://www.linkedin.com/in/varaprasad-constructions-3a5036447"
                }
                className={"menu-social-link"}
                aria-label={"LinkedIn"}
                target={"_blank"}
                rel={"noopener"}
              >
                {"\n          "}
                <svg
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"1.6"}
                  strokeLinecap={"round"}
                  strokeLinejoin={"round"}
                >
                  {"\n            "}
                  <path
                    d={
                      "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"
                    }
                  ></path>
                  {"\n            "}
                  <rect x={"2"} y={"9"} width={"4"} height={"12"}></rect>
                  {"\n            "}
                  <circle cx={"4"} cy={"4"} r={"2"}></circle>
                  {"\n          "}
                </svg>
                {"\n        "}
              </a>
              {"\n        "}
              <a
                href={"https://x.com/VaraprasadConst"}
                className={"menu-social-link"}
                aria-label={"X (Twitter)"}
                target={"_blank"}
                rel={"noopener"}
              >
                {"\n          "}
                <svg
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"1.6"}
                  strokeLinecap={"round"}
                  strokeLinejoin={"round"}
                >
                  {"\n            "}
                  <path d={"M4 4l16 16M20 4L4 20"}></path>
                  {"\n          "}
                </svg>
                {"\n        "}
              </a>
              {"\n      "}
            </div>
            {"\n    "}
          </div>
          {"\n  "}
        </div>
        {"\n\n  "}
        <div className={"menu-visual"} aria-hidden={"true"}>
          {"\n    "}
          <div
            className={"menu-visual-image"}
            style={{ backgroundImage: "url('/assets/villas_bg.webp')" }}
          ></div>
          {"\n    "}
          <div
            className={"menu-visual-image"}
            style={{ backgroundImage: "url('/assets/laurels-project.webp')" }}
          ></div>
          {"\n    "}
          <div
            className={"menu-visual-image"}
            style={{ backgroundImage: "url('/assets/laurels-image.jpg')" }}
          ></div>
          {"\n    "}
          <div
            className={"menu-visual-image"}
            style={{
              backgroundImage: "url('/assets/aishwarya-pride-project.png')",
            }}
          ></div>
          {"\n    "}
          <div
            className={"menu-visual-image"}
            style={{ backgroundImage: "url('/assets/icon-project.jpg')" }}
          ></div>
          {"\n    "}
          <div className={"menu-visual-wash"}></div>
          {"\n  "}
        </div>
        {"\n"}
      </div>
      {"\n"}
    </>
  );
}
