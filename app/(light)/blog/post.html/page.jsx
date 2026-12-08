// Content, classes and DOM order preserved from blog/post.html.
import Header from "../../../../components/Header";
import Footer from "../../../../components/Footer";
export const metadata = {
  title: "Our Journal | Vara Prasad Developers",
  description: "Stories, updates and insights from Vara Prasad Developers LLP.",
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
      {"\n\n  "}
      <Header />
      {"\n\n  "}
      <main>
        {"\n\n    "}
        <section className={"page-banner page-banner-light"}>
          {"\n      "}
          <div
            className={"page-banner-bg"}
            style={{ backgroundImage: "url('../assets/about_bg.jpeg')" }}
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
                <span className={"line-inner"}>{"From The"}</span>
              </span>
              {"\n          "}
              <span className={"line-mask"}>
                <span className={"line-inner title-accent"}>{"Journal"}</span>
              </span>
              {"\n        "}
            </h1>
            {"\n      "}
          </div>
          {"\n    "}
        </section>
        {"\n\n    "}
        <article className={"blog-post"} id={"blogPost"}>
          {"\n      "}
          <div className={"blog-post-inner"}>
            {"\n        "}
            <a href={"../blog.html"} className={"blog-post-back reveal-up"}>
              {"\n          "}
              <svg
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"1.6"}
              >
                {"\n            "}
                <path d={"M19 12H5M11 6l-6 6 6 6"}></path>
                {"\n          "}
              </svg>
              {"\n          "}
              <span>{"Back to Journal"}</span>
              {"\n        "}
            </a>
            {"\n\n        "}
            <div className={"blog-post-meta reveal-up"}>
              {"\n          "}
              <span className={"blog-card-tag"} id={"postCategory"}></span>
              {"\n          "}
              <span className={"blog-card-dot"} aria-hidden={"true"}></span>
              {"\n          "}
              <span className={"blog-card-date"} id={"postDate"}></span>
              {"\n        "}
            </div>
            {"\n\n        "}
            <h2 className={"blog-post-title reveal-up"} id={"postTitle"}></h2>
            {"\n\n        "}
            <div className={"blog-post-media reveal-up"}>
              {"\n          "}
              <img id={"postImage"} src={""} alt={""} />
              {"\n        "}
            </div>
            {"\n\n        "}
            <div className={"blog-post-body reveal-up"} id={"postBody"}></div>
            {"\n\n        "}
            <div className={"blog-post-cta reveal-up"}>
              {"\n          "}
              <span className={"blog-post-cta-label"}>
                {"Enjoyed this story?"}
              </span>
              {"\n          "}
              <a href={"../contact.html"} className={"about-cta"}>
                {"\n            "}
                <span className={"about-cta-text"}>{"Get in Touch"}</span>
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
            {"\n      "}
          </div>
          {"\n    "}
        </article>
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
