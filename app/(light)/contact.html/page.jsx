// Content, classes and DOM order preserved from contact.html.
import Header from "../../../components/Header";
import Footer from "../../../components/Footer";
export const metadata = {
  title: "Contact Us | Vara Prasad Developers",
  description:
    "Get in touch with Vara Prasad Developers LLP -- send us a message, find us on the map, or reach out by phone or email.",
};
export default function Page() {
  return (
    <>
      <noscript>
        {"\n    "}
        <style
          dangerouslySetInnerHTML={{
            __html:
              "\n      .reveal-up,\n      .contact-form,\n      .contact-map-panel {\n        opacity: 1 !important;\n        transform: none !important;\n        animation: none !important;\n      }\n\n      .page-banner-bg {\n        transform: none !important;\n        animation: none !important;\n      }\n    ",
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
            style={{ backgroundImage: "url('assets/contact_bg.jpeg')" }}
            aria-hidden={"true"}
          ></div>
          {"\n      "}
          <div className={"page-banner-wash"} aria-hidden={"true"}></div>
          {"\n\n      "}
          <div className={"page-banner-content reveal-up"}>
            {"\n        "}
            <span className={"page-banner-eyebrow"}>{"Get In Touch"}</span>
            {"\n        "}
            <h1 className={"page-banner-title heading-lines"}>
              {"\n          "}
              <span className={"line-mask"}>
                <span className={"line-inner"}>{"Your Dream Home"}</span>
              </span>
              {"\n          "}
              <span className={"line-mask"}>
                <span className={"line-inner title-accent"}>
                  {"Begins With A Message"}
                </span>
              </span>
              {"\n        "}
            </h1>
            {"\n      "}
          </div>
          {"\n    "}
        </section>
        {"\n\n    "}
        <section className={"contact-section"} id={"contact"}>
          {"\n      "}
          <div className={"contact-page-main"}>
            {"\n        "}
            <div className={"container"}>
              {"\n          "}
              <div className={"row contact-page-row"}>
                {"\n\n            "}
                <div className={"col-lg-6"}>
                  {"\n              "}
                  <form className={"contact-form"} id={"contactForm"}>
                    {"\n                "}
                    <div className={"contact-card-head"}>
                      {"\n                  "}
                      <span className={"contact-card-eyebrow"}>
                        {"Get In Touch"}
                      </span>
                      {"\n                  "}
                      <h2 className={"contact-card-title"}>
                        {"Send Us A Message"}
                      </h2>
                      {"\n                  "}
                      <p className={"contact-card-sub"}>
                        {
                          "Share a few details and our team will get back to you within one\n                    business day."
                        }
                      </p>
                      {"\n                "}
                    </div>
                    {"\n\n                "}
                    <div className={"contact-input-row"}>
                      {"\n                  "}
                      <div className={"contact-field"}>
                        {"\n                    "}
                        <span
                          className={"contact-field-icon"}
                          aria-hidden={"true"}
                        >
                          {"\n                      "}
                          <svg
                            viewBox={"0 0 24 24"}
                            fill={"none"}
                            stroke={"currentColor"}
                            strokeWidth={"1.5"}
                          >
                            {"\n                        "}
                            <circle cx={"12"} cy={"8"} r={"3.6"}></circle>
                            {"\n                        "}
                            <path
                              d={"M4.5 20c.8-4 4-6.2 7.5-6.2s6.7 2.2 7.5 6.2"}
                            ></path>
                            {"\n                      "}
                          </svg>
                          {"\n                    "}
                        </span>
                        {"\n                    "}
                        <input
                          type={"text"}
                          name={"name"}
                          className={"contact-input"}
                          placeholder={"Name"}
                          autoComplete={"name"}
                          maxLength={"60"}
                          required={true}
                        />
                        {"\n                  "}
                      </div>
                      {"\n\n                  "}
                      <div className={"contact-field"}>
                        {"\n                    "}
                        <span
                          className={"contact-field-icon"}
                          aria-hidden={"true"}
                        >
                          {"\n                      "}
                          <svg
                            viewBox={"0 0 24 24"}
                            fill={"none"}
                            stroke={"currentColor"}
                            strokeWidth={"1.4"}
                          >
                            {"\n                        "}
                            <path
                              d={
                                "M4.5 4.5c1.5-1 3-1 4 .3l1.3 2.1c.6.9.4 2-.4 2.7l-1 .9c.7 2 2.3 3.6 4.3 4.3l.9-1c.7-.8 1.8-1 2.7-.4l2.1 1.3c1.3 1 1.3 2.5.3 4-1.1 1.6-3 2.3-4.8 1.7C8.9 18.9 5.1 15.1 3.6 10c-.6-1.8.1-3.7 1.7-4.8z"
                              }
                            ></path>
                            {"\n                      "}
                          </svg>
                          {"\n                    "}
                        </span>
                        {"\n                    "}
                        <input
                          type={"tel"}
                          name={"phone"}
                          className={"contact-input"}
                          placeholder={"Number"}
                          autoComplete={"tel"}
                          maxLength={"16"}
                          required={true}
                        />
                        {"\n                  "}
                      </div>
                      {"\n                "}
                    </div>
                    {"\n\n                "}
                    <div className={"contact-field"}>
                      {"\n                  "}
                      <span
                        className={"contact-field-icon"}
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
                      <input
                        type={"email"}
                        name={"email"}
                        className={"contact-input"}
                        placeholder={"Email"}
                        autoComplete={"email"}
                        maxLength={"100"}
                        required={true}
                      />
                      {"\n                "}
                    </div>
                    {"\n\n                "}
                    <div className={"contact-field contact-field-textarea"}>
                      {"\n                  "}
                      <span
                        className={"contact-field-icon contact-field-icon-top"}
                        aria-hidden={"true"}
                      >
                        {"\n                    "}
                        <svg
                          viewBox={"0 0 24 24"}
                          fill={"none"}
                          stroke={"currentColor"}
                          strokeWidth={"1.3"}
                        >
                          {"\n                      "}
                          <path d={"M4 5.5h16v10H9l-4 4v-4H4v-10z"}></path>
                          {"\n                      "}
                          <path d={"M8 9.5h8M8 12.5h5"}></path>
                          {"\n                    "}
                        </svg>
                        {"\n                  "}
                      </span>
                      {"\n                  "}
                      <textarea
                        name={"message"}
                        className={"contact-input contact-textarea"}
                        placeholder={"Message"}
                        rows={"2"}
                        maxLength={"2000"}
                        required={true}
                      ></textarea>
                      {"\n                "}
                    </div>
                    {"\n\n                "}
                    <label
                      className={"form-consent"}
                      htmlFor={"contactConsent"}
                    >
                      {"\n                  "}
                      <input
                        type={"checkbox"}
                        id={"contactConsent"}
                        name={"consent"}
                        className={"form-consent-input"}
                        defaultValue={"yes"}
                        defaultChecked={true}
                        required={true}
                      />
                      {"\n                  "}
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
                      {"\n                "}
                    </label>
                    {"\n\n                "}
                    <input
                      type={"text"}
                      name={"website"}
                      className={"enq-hp"}
                      tabIndex={"-1"}
                      autoComplete={"off"}
                      aria-hidden={"true"}
                    />
                    {"\n\n                "}
                    <button type={"submit"} className={"contact-submit"}>
                      {"\n                  "}
                      <span>{"Send Message"}</span>
                      {"\n                  "}
                      <svg
                        viewBox={"0 0 24 24"}
                        fill={"none"}
                        stroke={"currentColor"}
                        strokeWidth={"1.6"}
                      >
                        {"\n                    "}
                        <path d={"M5 12h14M13 6l6 6-6 6"}></path>
                        {"\n                  "}
                      </svg>
                      {"\n                "}
                    </button>
                    {"\n                "}
                    <p
                      className={"enq-form-error"}
                      role={"alert"}
                      hidden={true}
                    ></p>
                    {"\n              "}
                  </form>
                  {"\n            "}
                </div>
                {"\n\n            "}
                <div className={"col-lg-6"}>
                  {"\n              "}
                  <div className={"contact-map-panel"}>
                    {"\n                "}
                    <div className={"contact-card-head"}>
                      {"\n                  "}
                      <span className={"contact-card-eyebrow"}>
                        {"Visit Us"}
                      </span>
                      {"\n                  "}
                      <h2 className={"contact-card-title"}>
                        {"Find Our Office"}
                      </h2>
                      {"\n                  "}
                      <p className={"contact-card-sub"}>
                        {
                          "Drop by during business hours, or reach out through any of the\n                    details below."
                        }
                      </p>
                      {"\n                "}
                    </div>
                    {"\n                "}
                    <div className={"contact-map-frame"}>
                      {"\n                  "}
                      <iframe
                        src={
                          "https://maps.google.com/maps?q=Anushka%20Trendz%2C%20Road%20No%2014%2C%20Banjara%20Hills%2C%20Hyderabad%2C%20Telangana%20500034&t=&z=15&ie=UTF8&iwloc=&output=embed"
                        }
                        title={"Vara Prasad Developers LLP location"}
                        loading={"lazy"}
                        referrerPolicy={"no-referrer-when-downgrade"}
                      ></iframe>
                      {"\n                "}
                    </div>
                    {"\n\n                "}
                    <ul className={"contact-details contact-details-card"}>
                      {"\n                  "}
                      <li className={"contact-detail"}>
                        {"\n                    "}
                        <span
                          className={"contact-detail-icon"}
                          aria-hidden={"true"}
                        >
                          {"\n                      "}
                          <svg
                            viewBox={"0 0 24 24"}
                            fill={"none"}
                            stroke={"currentColor"}
                            strokeWidth={"1.4"}
                          >
                            {"\n                        "}
                            <rect
                              x={"3"}
                              y={"5"}
                              width={"18"}
                              height={"14"}
                              rx={"2"}
                            ></rect>
                            {"\n                        "}
                            <path d={"m4 6.5 8 6 8-6"}></path>
                            {"\n                      "}
                          </svg>
                          {"\n                    "}
                        </span>
                        {"\n                    "}
                        <a href={"mailto:varaprasadconstructions@gmail.com"}>
                          {"varaprasadconstructions"}
                          <wbr />
                          {"@gmail.com"}
                        </a>
                        {"\n                  "}
                      </li>
                      {"\n                  "}
                      <li className={"contact-detail"}>
                        {"\n                    "}
                        <span
                          className={"contact-detail-icon"}
                          aria-hidden={"true"}
                        >
                          {"\n                      "}
                          <svg
                            viewBox={"0 0 24 24"}
                            fill={"none"}
                            stroke={"currentColor"}
                            strokeWidth={"1.4"}
                          >
                            {"\n                        "}
                            <path
                              d={
                                "M4.5 4.5c1.5-1 3-1 4 .3l1.3 2.1c.6.9.4 2-.4 2.7l-1 .9c.7 2 2.3 3.6 4.3 4.3l.9-1c.7-.8 1.8-1 2.7-.4l2.1 1.3c1.3 1 1.3 2.5.3 4-1.1 1.6-3 2.3-4.8 1.7C8.9 18.9 5.1 15.1 3.6 10c-.6-1.8.1-3.7 1.7-4.8z"
                              }
                            ></path>
                            {"\n                      "}
                          </svg>
                          {"\n                    "}
                        </span>
                        {"\n                    "}
                        <a href={"tel:+919848611388"}>{"+91 98486 11388"}</a>
                        {"\n                  "}
                      </li>
                      {"\n                  "}
                      <li className={"contact-detail"}>
                        {"\n                    "}
                        <span
                          className={"contact-detail-icon"}
                          aria-hidden={"true"}
                        >
                          {"\n                      "}
                          <svg
                            viewBox={"0 0 24 24"}
                            fill={"none"}
                            stroke={"currentColor"}
                            strokeWidth={"1.4"}
                          >
                            {"\n                        "}
                            <path
                              d={
                                "M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"
                              }
                            ></path>
                            {"\n                        "}
                            <circle cx={"12"} cy={"9.5"} r={"2.4"}></circle>
                            {"\n                      "}
                          </svg>
                          {"\n                    "}
                        </span>
                        {"\n                    "}
                        <span>
                          {
                            "401, Anushka Trendz, Road No.14, Banjara Hills, Hyderabad – 500034."
                          }
                        </span>
                        {"\n                  "}
                      </li>
                      {"\n                "}
                    </ul>
                    {"\n              "}
                  </div>
                  {"\n            "}
                </div>
                {"\n\n          "}
              </div>
              {"\n        "}
            </div>
            {"\n      "}
          </div>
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
