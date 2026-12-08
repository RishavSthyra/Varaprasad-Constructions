// Content, classes and DOM order preserved from thank-you.html.
import Header from "../../../components/Header";
import Footer from "../../../components/Footer";
import BookAppointmentConversion from "../../../components/BookAppointmentConversion";
export const metadata = {
  title: "Thank You | Vara Prasad Developers",
  robots: "noindex",
};
export default function Page() {
  return (
    <>
      <BookAppointmentConversion />
      {"\n  "}
      <Header />
      {"\n\n  "}
      <main>
        {"\n    "}
        <section className={"thanks-section"}>
          {"\n      "}
          <div className={"thanks-inner"}>
            {"\n        "}
            <div className={"thanks-tick"} aria-hidden={"true"}>
              {"\n          "}
              <svg
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"1.5"}
              >
                <path d={"M5 12.5l4.5 4.5L19 7.5"}></path>
              </svg>
              {"\n        "}
            </div>
            {"\n        "}
            <span className={"about-eyebrow"}>{"Enquiry Received"}</span>
            {"\n        "}
            <h1 className={"thanks-title"}>{"Thank you for your interest"}</h1>
            {"\n        "}
            <p className={"thanks-copy"}>
              {
                "We’ve received your details. A member of the Vara Prasad team will be in touch with you shortly."
              }
            </p>
            {"\n        "}
            <div className={"thanks-actions"}>
              {"\n          "}
              <a href={"index.html"} className={"about-cta"}>
                {"\n            "}
                <span className={"about-cta-text"}>{"Back to Home"}</span>
                {"\n            "}
                <svg
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"1.4"}
                >
                  <path d={"M5 12h14M13 6l6 6-6 6"}></path>
                </svg>
                {"\n          "}
              </a>
              {"\n          "}
              <a href={"projects.html"} className={"about-cta"}>
                {"\n            "}
                <span className={"about-cta-text"}>{"View Our Projects"}</span>
                {"\n            "}
                <svg
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"1.4"}
                >
                  <path d={"M5 12h14M13 6l6 6-6 6"}></path>
                </svg>
                {"\n          "}
              </a>
              {"\n        "}
            </div>
            {"\n      "}
          </div>
          {"\n    "}
        </section>
        {"\n  "}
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
