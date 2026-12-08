// Content, classes and DOM order preserved from projects.html.
import Header from "../../../components/Header";
import Footer from "../../../components/Footer";
export const metadata = {
  title: "Our Projects | Vara Prasad Constructions",
  description:
    "Ongoing, upcoming and completed projects by Vara Prasad Constructions -- Srivari Meadows at Mokila, Muthyapaga Icon at Kukatpally, The Laurels, Srivari Avenues at Mallampet, GVC Square at Banjara Hills and more across Hyderabad.",
};
export default function Page() {
  return (
    <>
      <noscript>
        {"\n    "}
        <style
          dangerouslySetInnerHTML={{
            __html:
              "\n      .reveal-up,\n      .project-card {\n        opacity: 1 !important;\n        transform: none !important;\n        animation: none !important;\n      }\n\n      .page-banner-bg {\n        transform: none !important;\n        animation: none !important;\n      }\n    ",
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
            className={"page-banner-bg"}
            style={{ backgroundImage: "url('assets/villas_bg.webp')" }}
            aria-hidden={"true"}
          ></div>
          {"\n      "}
          <div className={"page-banner-wash"} aria-hidden={"true"}></div>
          {"\n\n      "}
          <div className={"page-banner-content reveal-up"}>
            {"\n        "}
            <span className={"page-banner-eyebrow"}>{"Our Projects"}</span>
            {"\n        "}
            <h1 className={"page-banner-title heading-lines"}>
              {"\n          "}
              <span className={"line-mask"}>
                <span className={"line-inner"}>{"Built"}</span>
              </span>
              {"\n          "}
              <span className={"line-mask"}>
                <span className={"line-inner title-accent"}>{"For You"}</span>
              </span>
              {"\n        "}
            </h1>
            {"\n      "}
          </div>
          {"\n    "}
        </section>
        {"\n\n    "}
        <section
          className={"projects-listing header-light-trigger"}
          id={"projectsListing"}
        >
          {"\n      "}
          <div className={"about-section-head reveal-up"}>
            {"\n        "}
            <span className={"section-eyebrow"}>{"Portfolio"}</span>
            {"\n        "}
            <h2 className={"section-heading heading-lines"}>
              {"\n          "}
              <span className={"line-mask"}>
                <span className={"line-inner"}>
                  {"From Groundbreaking to Handover"}
                </span>
              </span>
              {"\n        "}
            </h2>
            {"\n        "}
            <div className={"section-divider"} aria-hidden={"true"}>
              <span></span>
            </div>
            {"\n        "}
            <p className={"projects-listing-intro"}>
              {
                "Two decades of work across Hyderabad — villas at Mokila and Mallampet, residences in\n          Kukatpally, a commercial landmark in Banjara Hills, and the next address already on the drawing board. Filter by stage to see where each one stands\n          today."
              }
            </p>
            {"\n      "}
          </div>
          {"\n\n      "}
          {"\n      "}
          <div
            className={"projects-filter-tabs reveal-up"}
            id={"projectsFilterTabs"}
            role={"tablist"}
            aria-label={"Filter projects by stage"}
          >
            {"\n        "}
            <button
              type={"button"}
              className={"projects-filter-tab is-active"}
              data-filter={"ongoing"}
              role={"tab"}
              aria-selected={"true"}
            >
              {"Ongoing"}
              <span
                className={"projects-filter-count"}
                aria-hidden={"true"}
              ></span>
            </button>
            {"\n        "}
            <button
              type={"button"}
              className={"projects-filter-tab"}
              data-filter={"upcoming"}
              role={"tab"}
              aria-selected={"false"}
            >
              {"Upcoming"}
              <span
                className={"projects-filter-count"}
                aria-hidden={"true"}
              ></span>
            </button>
            {"\n        "}
            <button
              type={"button"}
              className={"projects-filter-tab"}
              data-filter={"completed"}
              role={"tab"}
              aria-selected={"false"}
            >
              {"Completed"}
              <span
                className={"projects-filter-count"}
                aria-hidden={"true"}
              ></span>
            </button>
            {"\n      "}
          </div>
          {"\n\n      "}
          <div className={"projects-groups"} id={"projectsGroups"}>
            {"\n\n        "}
            {"\n        "}
            <section
              className={"projects-group"}
              data-group={"ongoing"}
              aria-label={"Ongoing projects"}
            >
              {"\n\n          "}
              <div className={"projects-grid"}>
                {"\n\n            "}
                <article className={"project-card"} data-status={"ongoing"}>
                  {"\n              "}
                  <div className={"project-card-media"}>
                    {"\n                "}
                    <img
                      src={"assets/villas_bg.webp"}
                      alt={"Srivari Meadows villas at Mokila, Hyderabad"}
                      loading={"lazy"}
                    />
                    {"\n                "}
                    <span className={"project-card-status"}>{"Ongoing"}</span>
                    {"\n              "}
                  </div>
                  {"\n              "}
                  <div className={"project-card-body"}>
                    {"\n                "}
                    <span className={"project-card-location"}>
                      {"\n                  "}
                      <svg
                        viewBox={"0 0 24 24"}
                        fill={"none"}
                        stroke={"currentColor"}
                        strokeWidth={"1.4"}
                        aria-hidden={"true"}
                      >
                        {"\n                    "}
                        <path
                          d={
                            "M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"
                          }
                        ></path>
                        {"\n                    "}
                        <circle cx={"12"} cy={"9.5"} r={"2.4"}></circle>
                        {"\n                  "}
                      </svg>
                      {
                        "\n                  Mokila, Outer Ring Road, Hyderabad\n                "
                      }
                    </span>
                    {"\n                "}
                    <h4 className={"project-card-title"}>
                      {"Srivari Meadows"}
                    </h4>
                    {"\n                "}
                    <p className={"project-card-desc"}>
                      {
                        "A gated community of 117 spacious four-bedroom villas set across 14\n                  acres at Mokila — G+2 homes planned around a well-equipped clubhouse of 22,000 sq.ft, infinity pool and\n                  landscaped walking trails, designed for elevated community living."
                      }
                    </p>
                    {"\n\n                "}
                    <dl className={"project-card-specs"}>
                      {"\n                  "}
                      <div className={"project-spec"}>
                        {"\n                    "}
                        <dt>{"Configuration"}</dt>
                        {"\n                    "}
                        <dd>
                          {"4 BHK Villas"}
                          <br />
                          {"BUA 4,254-4,800 sq.ft."}
                        </dd>
                        {"\n                  "}
                      </div>
                      {"\n                  "}
                      <div className={"project-spec"}>
                        {"\n                    "}
                        <dt>{"Extent"}</dt>
                        {"\n                    "}
                        <dd>{"14 Acres · 117 Villas"}</dd>
                        {"\n                  "}
                      </div>
                      {"\n                  "}
                      <div className={"project-spec"}>
                        {"\n                    "}
                        <dt>{"Layout"}</dt>
                        {"\n                    "}
                        <dd>{"300-350 sq.yds · East & West facing"}</dd>
                        {"\n                  "}
                      </div>
                      {"\n                  "}
                      <div className={"project-spec"}>
                        {"\n                    "}
                        <dt>{"Amenities"}</dt>
                        {"\n                    "}
                        <dd>{"22,000 sq.ft Clubhouse"}</dd>
                        {"\n                  "}
                      </div>
                      {"\n                  \n                "}
                    </dl>
                    {"\n\n                "}
                    <p className={"project-card-rera"}>
                      {"TG RERA — P02400004825"}
                    </p>
                    {"\n\n                "}
                    <div className={"project-card-links"}>
                      {"\n                  "}
                      <a
                        href={"https://srivarimeadows.in/"}
                        className={"project-card-link"}
                        target={"_blank"}
                        rel={"noopener"}
                      >
                        {"\n                    "}
                        <span>{"Visit Project Site"}</span>
                        {"\n                    "}
                        <svg
                          viewBox={"0 0 24 24"}
                          fill={"none"}
                          stroke={"currentColor"}
                          strokeWidth={"1.6"}
                          aria-hidden={"true"}
                        >
                          {"\n                      "}
                          <path d={"M7 17L17 7M9 7h8v8"}></path>
                          {"\n                    "}
                        </svg>
                        {"\n                  "}
                      </a>
                      {"\n                  "}
                      <a
                        href={"contact.html"}
                        data-enquire={""}
                        className={"project-card-link project-card-link-muted"}
                      >
                        {"\n                    "}
                        <span>{"Enquire Now"}</span>
                        {"\n                    "}
                        <svg
                          viewBox={"0 0 24 24"}
                          fill={"none"}
                          stroke={"currentColor"}
                          strokeWidth={"1.6"}
                          aria-hidden={"true"}
                        >
                          {"\n                      "}
                          <path d={"M5 12h14M13 6l6 6-6 6"}></path>
                          {"\n                    "}
                        </svg>
                        {"\n                  "}
                      </a>
                      {"\n                "}
                    </div>
                    {"\n              "}
                  </div>
                  {"\n            "}
                </article>
                {"\n\n            "}
                <article className={"project-card"} data-status={"ongoing"}>
                  {"\n              "}
                  <div className={"project-card-media"}>
                    {"\n                "}
                    <img
                      src={"assets/icon-project.jpg"}
                      alt={
                        "Muthyapaga Icon apartments at Kukatpally, Hyderabad"
                      }
                      loading={"lazy"}
                    />
                    {"\n                "}
                    <span className={"project-card-status"}>{"Ongoing"}</span>
                    {"\n              "}
                  </div>
                  {"\n              "}
                  <div className={"project-card-body"}>
                    {"\n                "}
                    <span className={"project-card-location"}>
                      {"\n                  "}
                      <svg
                        viewBox={"0 0 24 24"}
                        fill={"none"}
                        stroke={"currentColor"}
                        strokeWidth={"1.4"}
                        aria-hidden={"true"}
                      >
                        {"\n                    "}
                        <path
                          d={
                            "M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"
                          }
                        ></path>
                        {"\n                    "}
                        <circle cx={"12"} cy={"9.5"} r={"2.4"}></circle>
                        {"\n                  "}
                      </svg>
                      {
                        "\n                  Behind Metro Cash & Carry, Kukatpally, Hyderabad\n                "
                      }
                    </span>
                    {"\n                "}
                    <h4 className={"project-card-title"}>
                      {"Muthyapaga Icon"}
                    </h4>
                    {"\n                "}
                    <p className={"project-card-desc"}>
                      {
                        "A thoughtfully designed gated community of 220 apartments spanning\n                  1.67 acres in the heart of Kukatpally, just behind Metro Cash & Carry — 11 storeys\n                  planned around an 8,400 sq.ft. clubhouse, balancing privacy with a vibrant community atmosphere."
                      }
                    </p>
                    {"\n\n                "}
                    <dl className={"project-card-specs"}>
                      {"\n                  "}
                      <div className={"project-spec"}>
                        {"\n                    "}
                        <dt>{"Configuration"}</dt>
                        {"\n                    "}
                        <dd>{"220 Apartments"}</dd>
                        {"\n                  "}
                      </div>
                      {"\n                  "}
                      <div className={"project-spec"}>
                        {"\n                    "}
                        <dt>{"Extent"}</dt>
                        {"\n                    "}
                        <dd>{"1.67 Acres"}</dd>
                        {"\n                  "}
                      </div>
                      {"\n                  "}
                      <div className={"project-spec"}>
                        {"\n                    "}
                        <dt>{"Layout"}</dt>
                        {"\n                    "}
                        <dd>{"11 Storeys"}</dd>
                        {"\n                  "}
                      </div>
                      {"\n                  "}
                      <div className={"project-spec"}>
                        {"\n                    "}
                        <dt>{"Amenities"}</dt>
                        {"\n                    "}
                        <dd>{"8,400 sq.ft. Clubhouse"}</dd>
                        {"\n                  "}
                      </div>
                      {"\n                "}
                    </dl>
                    {"\n\n                "}
                    <a
                      href={"contact.html"}
                      data-enquire={""}
                      className={"project-card-link"}
                    >
                      {"\n                  "}
                      <span>{"Enquire Now"}</span>
                      {"\n                  "}
                      <svg
                        viewBox={"0 0 24 24"}
                        fill={"none"}
                        stroke={"currentColor"}
                        strokeWidth={"1.6"}
                        aria-hidden={"true"}
                      >
                        {"\n                    "}
                        <path d={"M5 12h14M13 6l6 6-6 6"}></path>
                        {"\n                  "}
                      </svg>
                      {"\n                "}
                    </a>
                    {"\n              "}
                  </div>
                  {"\n            "}
                </article>
                {"\n\n          "}
              </div>
              {"\n        "}
            </section>
            {"\n\n        "}
            {"\n        "}
            <section
              className={"projects-group"}
              data-group={"upcoming"}
              aria-label={"Upcoming projects"}
            >
              {"\n\n          "}
              <div className={"projects-grid"}>
                {"\n\n            "}
                <article className={"project-card"} data-status={"upcoming"}>
                  {"\n              "}
                  <div className={"project-card-media"}>
                    {"\n                "}
                    <img
                      src={"assets/laurels.jpg"}
                      alt={
                        "The Laurels boutique villa community concept render, Kondakal, Mokila"
                      }
                      loading={"lazy"}
                    />
                    {"\n                "}
                    <span className={"project-card-status"}>{"Upcoming"}</span>
                    {"\n              "}
                  </div>
                  {"\n              "}
                  <div className={"project-card-body"}>
                    {"\n                "}
                    <span className={"project-card-location"}>
                      {"\n                  "}
                      <svg
                        viewBox={"0 0 24 24"}
                        fill={"none"}
                        stroke={"currentColor"}
                        strokeWidth={"1.4"}
                        aria-hidden={"true"}
                      >
                        {"\n                    "}
                        <path
                          d={
                            "M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"
                          }
                        ></path>
                        {"\n                    "}
                        <circle cx={"12"} cy={"9.5"} r={"2.4"}></circle>
                        {"\n                  "}
                      </svg>
                      {
                        "\n                  Kondakal, Mokila, Hyderabad\n                "
                      }
                    </span>
                    {"\n                "}
                    <h4 className={"project-card-title"}>{"The Laurels"}</h4>
                    {"\n                "}
                    <p className={"project-card-desc"}>
                      {
                        "A boutique community of 78 villas at Kondakal, Mokila —\n                  crafted for those who have earned a life of distinction. Configurations, pricing and launch\n                  dates go to our interest list first."
                      }
                    </p>
                    {"\n\n                "}
                    <dl className={"project-card-specs"}>
                      {"\n                  "}
                      <div className={"project-spec"}>
                        {"\n                    "}
                        <dt>{"Configuration"}</dt>
                        {"\n                    "}
                        <dd>
                          {"351, 450 & 531 sq.yds."}
                          <br />
                          {"BUA 5,400-7,800 sq.ft."}
                        </dd>
                        {"\n                  "}
                      </div>
                      {"\n                  "}
                      <div className={"project-spec"}>
                        {"\n                    "}
                        <dt>{"Extent"}</dt>
                        {"\n                    "}
                        <dd>
                          {"13.04 Guntas · 78 Villas"}
                          <br />
                          {"All East & West facing villas"}
                        </dd>
                        {"\n                  "}
                      </div>
                      {"\n                  "}
                      <div className={"project-spec"}>
                        {"\n                    "}
                        <dt>{"Stage"}</dt>
                        {"\n                    "}
                        <dd>{"Under approval"}</dd>
                        {"\n                  "}
                      </div>
                      {"\n                "}
                    </dl>
                    {"\n\n                "}
                    <a
                      href={"contact.html"}
                      data-enquire={""}
                      className={"project-card-link"}
                    >
                      {"\n                  "}
                      <span>{"Register Interest"}</span>
                      {"\n                  "}
                      <svg
                        viewBox={"0 0 24 24"}
                        fill={"none"}
                        stroke={"currentColor"}
                        strokeWidth={"1.6"}
                        aria-hidden={"true"}
                      >
                        {"\n                    "}
                        <path d={"M5 12h14M13 6l6 6-6 6"}></path>
                        {"\n                  "}
                      </svg>
                      {"\n                "}
                    </a>
                    {"\n              "}
                  </div>
                  {"\n            "}
                </article>
                {"\n\n            "}
                <article className={"project-card"} data-status={"upcoming"}>
                  {"\n              "}
                  <div className={"project-card-media"}>
                    {"\n                "}
                    <img
                      src={"assets/180sqft-villas.png"}
                      alt={
                        "Srivari Avenues villa community concept render, Mallampet, IDA Bolarum"
                      }
                      loading={"lazy"}
                    />
                    {"\n                "}
                    <span className={"project-card-status"}>{"Upcoming"}</span>
                    {"\n              "}
                  </div>
                  {"\n              "}
                  <div className={"project-card-body"}>
                    {"\n                "}
                    <span className={"project-card-location"}>
                      {"\n                  "}
                      <svg
                        viewBox={"0 0 24 24"}
                        fill={"none"}
                        stroke={"currentColor"}
                        strokeWidth={"1.4"}
                        aria-hidden={"true"}
                      >
                        {"\n                    "}
                        <path
                          d={
                            "M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"
                          }
                        ></path>
                        {"\n                    "}
                        <circle cx={"12"} cy={"9.5"} r={"2.4"}></circle>
                        {"\n                  "}
                      </svg>
                      {
                        "\n                  Mallampet, IDA Bolarum, Hyderabad\n                "
                      }
                    </span>
                    {"\n                "}
                    <h4 className={"project-card-title"}>
                      {"Srivari Avenues"}
                    </h4>
                    {"\n                "}
                    <p className={"project-card-desc"}>
                      {
                        "A gated villa community of 86 homes at Mallampet, IDA Bolarum, a ten-minute drive\n                  from ORR Exit 4A — generous plots of 180 to 220 sq.yds. planned along tree-lined avenues,\n                  bringing the Srivari way of living to the city’s fast-growing north-west."
                      }
                    </p>
                    {"\n\n                "}
                    <dl className={"project-card-specs"}>
                      {"\n                  "}
                      <div className={"project-spec"}>
                        {"\n                    "}
                        <dt>{"Configuration"}</dt>
                        {"\n                    "}
                        <dd>
                          {"180-220 sq.yds."}
                          <br />
                          {"BUA 2,700-3,200 sq.ft."}
                        </dd>
                        {"\n                  "}
                      </div>
                      {"\n                  "}
                      {"\n                  "}
                      <div className={"project-spec"}>
                        {"\n                    "}
                        <dt>{"Extent"}</dt>
                        {"\n                    "}
                        <dd>
                          {"6.00 Acres · 86 Villas"}
                          <br />
                          {"All East & West facing villas"}
                        </dd>
                        {"\n                  "}
                      </div>
                      {"\n                  "}
                      <div className={"project-spec"}>
                        {"\n                    "}
                        <dt>{"Stage"}</dt>
                        {"\n                    "}
                        <dd>{"Under approval"}</dd>
                        {"\n                  "}
                      </div>
                      {"\n                "}
                    </dl>
                    {"\n\n                "}
                    <a
                      href={"contact.html"}
                      data-enquire={""}
                      className={"project-card-link"}
                    >
                      {"\n                  "}
                      <span>{"Register Interest"}</span>
                      {"\n                  "}
                      <svg
                        viewBox={"0 0 24 24"}
                        fill={"none"}
                        stroke={"currentColor"}
                        strokeWidth={"1.6"}
                        aria-hidden={"true"}
                      >
                        {"\n                    "}
                        <path d={"M5 12h14M13 6l6 6-6 6"}></path>
                        {"\n                  "}
                      </svg>
                      {"\n                "}
                    </a>
                    {"\n              "}
                  </div>
                  {"\n            "}
                </article>
                {"\n\n            "}
                {"\n            "}
                <article className={"project-card"} data-status={"upcoming"}>
                  {"\n              "}
                  <div className={"project-card-media"}>
                    {"\n                "}
                    <img
                      src={"assets/srivari-residences.png"}
                      alt={
                        "Srivari Residences concept render, Alkapoor, Manikonda"
                      }
                      loading={"lazy"}
                    />
                    {"\n                "}
                    <span className={"project-card-status"}>{"Upcoming"}</span>
                    {"\n              "}
                  </div>
                  {"\n              "}
                  <div className={"project-card-body"}>
                    {"\n                "}
                    <span className={"project-card-location"}>
                      {"\n                  "}
                      <svg
                        viewBox={"0 0 24 24"}
                        fill={"none"}
                        stroke={"currentColor"}
                        strokeWidth={"1.4"}
                        aria-hidden={"true"}
                      >
                        {"\n                    "}
                        <path
                          d={
                            "M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"
                          }
                        ></path>
                        {"\n                    "}
                        <circle cx={"12"} cy={"9.5"} r={"2.4"}></circle>
                        {"\n                  "}
                      </svg>
                      {
                        "\n                  Alkapoor, Manikonda, Hyderabad\n                "
                      }
                    </span>
                    {"\n                "}
                    <h4 className={"project-card-title"}>
                      {"Srivari Residences"}
                    </h4>
                    {"\n                "}
                    <p className={"project-card-desc"}>
                      {
                        "The next chapter in the Srivari series — a considered\n                  residential address at Alkapoor, Manikonda, now on the drawing board. Configurations and\n                  launch details will be shared with our interest list first."
                      }
                    </p>
                    {"\n\n                "}
                    <dl className={"project-card-specs"}>
                      {"\n                  "}
                      <div className={"project-spec"}>
                        {"\n                    "}
                        <dt>{"Configuration"}</dt>
                        {"\n                    "}
                        <dd>{"BUA 1,800-2,200 sq.ft."}</dd>
                        {"\n                  "}
                      </div>
                      {"\n                  "}
                      <div className={"project-spec"}>
                        {"\n                    "}
                        <dt>{"Extent"}</dt>
                        {"\n                    "}
                        <dd>{"2,200 sq.yds. · 30 Flats"}</dd>
                        {"\n                  "}
                      </div>
                      {"\n                  "}
                      <div className={"project-spec"}>
                        {"\n                    "}
                        <dt>{"Launch"}</dt>
                        {"\n                    "}
                        <dd>{"To be announced"}</dd>
                        {"\n                  "}
                      </div>
                      {"\n                "}
                    </dl>
                    {"\n\n                "}
                    <a
                      href={"contact.html"}
                      data-enquire={""}
                      className={"project-card-link"}
                    >
                      {"\n                  "}
                      <span>{"Register Interest"}</span>
                      {"\n                  "}
                      <svg
                        viewBox={"0 0 24 24"}
                        fill={"none"}
                        stroke={"currentColor"}
                        strokeWidth={"1.6"}
                        aria-hidden={"true"}
                      >
                        {"\n                    "}
                        <path d={"M5 12h14M13 6l6 6-6 6"}></path>
                        {"\n                  "}
                      </svg>
                      {"\n                "}
                    </a>
                    {"\n              "}
                  </div>
                  {"\n            "}
                </article>
                {"\n\n          "}
              </div>
              {"\n        "}
            </section>
            {"\n\n        "}
            {"\n        "}
            <section
              className={"projects-group"}
              data-group={"completed"}
              aria-label={"Completed projects"}
            >
              {"\n\n          "}
              <div className={"projects-grid"}>
                {"\n\n            "}
                <article className={"project-card"} data-status={"completed"}>
                  {"\n              "}
                  <div className={"project-card-media"}>
                    {"\n                "}
                    <img
                      src={"assets/aishwarya-pride-project.png"}
                      alt={
                        "Aishwarya Pride residences at Kukatpally, Hyderabad"
                      }
                      loading={"lazy"}
                    />
                    {"\n                "}
                    <span className={"project-card-status"}>{"Completed"}</span>
                    {"\n              "}
                  </div>
                  {"\n              "}
                  <div className={"project-card-body"}>
                    {"\n                "}
                    <span className={"project-card-location"}>
                      {"\n                  "}
                      <svg
                        viewBox={"0 0 24 24"}
                        fill={"none"}
                        stroke={"currentColor"}
                        strokeWidth={"1.4"}
                        aria-hidden={"true"}
                      >
                        {"\n                    "}
                        <path
                          d={
                            "M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"
                          }
                        ></path>
                        {"\n                    "}
                        <circle cx={"12"} cy={"9.5"} r={"2.4"}></circle>
                        {"\n                  "}
                      </svg>
                      {
                        "\n                  Kukatpally, Hyderabad\n                "
                      }
                    </span>
                    {"\n                "}
                    <h4 className={"project-card-title"}>
                      {"Aishwarya Pride"}
                    </h4>
                    {"\n                "}
                    <p className={"project-card-desc"}>
                      {
                        "A residential development by Vara Prasad Constructions in Kukatpally,\n                  completed in 2018 — an intimate address of just fifteen residences over five floors,\n                  delivered, handed over and fully occupied."
                      }
                    </p>
                    {"\n\n                "}
                    <dl className={"project-card-specs"}>
                      {"\n                  "}
                      {"\n                  "}
                      <div className={"project-spec"}>
                        {"\n                    "}
                        <dt>{"Scale"}</dt>
                        {"\n                    "}
                        <dd>{"15 Residences · 5 Floors"}</dd>
                        {"\n                  "}
                      </div>
                      {"\n                  "}
                      <div className={"project-spec"}>
                        {"\n                    "}
                        <dt>{"Status"}</dt>
                        {"\n                    "}
                        <dd>{"Delivered"}</dd>
                        {"\n                  "}
                      </div>
                      {"\n                "}
                    </dl>
                    {"\n\n                "}
                    <p className={"project-card-rera"}>
                      {"TG RERA — P02200000263"}
                    </p>
                    {"\n              "}
                  </div>
                  {"\n            "}
                </article>
                {"\n\n            "}
                <article className={"project-card"} data-status={"completed"}>
                  {"\n              "}
                  <div className={"project-card-media"}>
                    {"\n                "}
                    <img
                      src={"assets/GVC-image.png"}
                      alt={
                        "GVC Square commercial complex, Banjara Hills, Hyderabad"
                      }
                      loading={"lazy"}
                    />
                    {"\n                "}
                    <span className={"project-card-status"}>{"Completed"}</span>
                    {"\n              "}
                  </div>
                  {"\n              "}
                  <div className={"project-card-body"}>
                    {"\n                "}
                    <span className={"project-card-location"}>
                      {"\n                  "}
                      <svg
                        viewBox={"0 0 24 24"}
                        fill={"none"}
                        stroke={"currentColor"}
                        strokeWidth={"1.4"}
                        aria-hidden={"true"}
                      >
                        {"\n                    "}
                        <path
                          d={
                            "M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"
                          }
                        ></path>
                        {"\n                    "}
                        <circle cx={"12"} cy={"9.5"} r={"2.4"}></circle>
                        {"\n                  "}
                      </svg>
                      {
                        "\n                  Road No. 1, Banjara Hills, Hyderabad\n                "
                      }
                    </span>
                    {"\n                "}
                    <h4 className={"project-card-title"}>{"GVC Square"}</h4>
                    {"\n                "}
                    <p className={"project-card-desc"}>
                      {
                        "A five-storey commercial complex on Road No. 1, Banjara Hills,\n                  directly opposite GVK One Mall — a prominent address on one of Hyderabad’s most\n                  sought-after commercial corridors, delivered and fully operational."
                      }
                    </p>
                    {"\n\n                "}
                    <dl className={"project-card-specs"}>
                      {"\n                  "}
                      {"\n                  "}
                      <div className={"project-spec"}>
                        {"\n                    "}
                        <dt>{"Layout"}</dt>
                        {"\n                    "}
                        <dd>{"5 Storeys"}</dd>
                        {"\n                  "}
                      </div>
                      {"\n                  "}
                      {"\n                  "}
                      <div className={"project-spec"}>
                        {"\n                    "}
                        <dt>{"Status"}</dt>
                        {"\n                    "}
                        <dd>{"Delivered"}</dd>
                        {"\n                  "}
                      </div>
                      {"\n                "}
                    </dl>
                    {"\n              "}
                  </div>
                  {"\n            "}
                </article>
                {"\n\n          "}
              </div>
              {"\n        "}
            </section>
            {"\n\n        "}
            {"\n        "}
            <p className={"projects-empty"} id={"projectsEmpty"} hidden={true}>
              {"No projects in this stage right now. "}
              <a href={"contact.html"}>{"Talk to us"}</a>
              {" about what’s next."}
            </p>
            {"\n\n      "}
          </div>
          {"\n\n      "}
          <div className={"projects-listing-cta reveal-up"}>
            {"\n        "}
            <p>
              {
                "Looking for something specific — a villa at Mokila, or early word on the next launch?"
              }
            </p>
            {"\n        "}
            <a href={"contact.html"} className={"projects-cta"}>
              {"\n          "}
              <span className={"projects-cta-text"}>{"Talk To Our Team"}</span>
              {"\n          "}
              <span className={"projects-cta-line"} aria-hidden={"true"}></span>
              {"\n        "}
            </a>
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
