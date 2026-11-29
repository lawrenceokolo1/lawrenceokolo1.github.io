import { AVAILABILITY, EDUCATION, EXPERIENCE, LINKS } from "./content.js";
import { BackLink } from "./navigation.jsx";
import { POSTS } from "./posts.jsx";

const CERTS = [
  { title: "Privacy and Cybersecurity 101", issued: "Oct 2026", img: "/img/certs/privacy-cybersecurity.webp" },
  { title: "Level 4: Communication and Partner Engagement", issued: "Oct 2026", img: "/img/certs/communication-partner-engagement.webp" },
  { title: "Introduction to Occupational Health and Safety", issued: "Nov 2026", img: "/img/certs/occupational-health-safety.webp" },
];

const TALKS = [
  {
    when: "Oct 2026",
    what: "Vancouver Physical AI Workshop, hosted by Voxel51",
    detail: "Live demo of the VASI Microbot.",
    href: "/notes/physical-ai-workshop-microbot/",
  },
  {
    when: "Mar 2026",
    what: "Vancouver AI Meetup #27 (BC + AI), H.R. MacMillan Space Centre",
    detail: "Opened the meetup with AI agents driving a real robot through AgenticROS.",
    href: "/notes/vancouver-ai-meetup-agenticros/",
  },
  {
    when: "Ongoing",
    what: "VASI meetups and BC robotics events",
    detail: "Hosting VASI community sessions in Vancouver, and joining robotics meetups across BC, including in Victoria.",
  },
];

const Ext = ({ href, children }) => (
  <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>
);

export default function About() {
  return (
    <article className="page">
      <div className="wrap page__wrap">
        <BackLink />
        <p className="page__meta"><a href="/">Lawrence Okolo</a><span>About</span></p>
        <h1 className="page__title">Hands-on engineer, from data to deployment.</h1>

        <div className="about__intro">
          <div className="prose">
            <p className="prose__lead">
              I&apos;m Lawrence Okolo, an AI and machine learning engineer in Vancouver, BC. I work across LLM systems,
              machine learning, data engineering, and robotics.
            </p>
            <p>
              I write the code, train the models, build the data pipelines, and deploy systems in front of real users.
              I care about systems that hold up outside the lab, in production and in the physical world.
            </p>
            <p>{AVAILABILITY}</p>
          </div>
          <figure className="about__portrait">
            <img src="/img/victoria.webp" alt="Lawrence Okolo in front of the BC Parliament Buildings in Victoria" loading="eager" />
            <figcaption>Victoria, BC</figcaption>
          </figure>
        </div>

        <div className="prose">
          <h2>The path here</h2>
          <p>
            I came up through production machine learning. At The FMN Group I built and ran the ML infrastructure
            behind demand-forecasting models across multiple regions for nearly four years. Those models cut inventory
            costs by 12%. The lesson stuck: a model is only worth what it does in production.
          </p>
          <p>
            At Cognizant I delivered machine learning research across 13+ technical domains: deep learning,
            statistical modelling, and ML systems design. At the Canadian Red Cross I built the data infrastructure and
            quality standards behind humanitarian operations across Canada, where bad data has real consequences for
            people who need help.
          </p>
          <p>
            My Master&apos;s in Applied Machine Intelligence at {EDUCATION.school} brought it together: production
            ML, robotic autonomy, and spatial reasoning.
          </p>

          <h2>What I do now</h2>
          <h3>HUGE: Lead AI Engineer</h3>
          <p>
            I lead AI engineering at HUGE across robotics and applied AI, from model development to the infrastructure
            that ships it.
          </p>

          <h3>VASI Systems: Robotics R&amp;D</h3>
          <p>
            At <Ext href="https://vasi.ca">VASI Systems</Ext> I work on spatial intelligence and autonomous robots for
            complex indoor buildings:
          </p>
          <ul>
            <li>
              <strong>A spatial platform</strong> that turns floor plans into a live, routable model of every room,
              corridor, lift, and door. <Ext href="https://spatial.vasi.ca/jj">Open the live map</Ext>.
            </li>
            <li>
              <strong>Robots</strong>: Unitree and AgiBot quadrupeds, and custom robots including the VASI Microbot.
            </li>
            <li>
              <strong>Autonomy</strong>: moving from a classical navigation stack to{" "}
              <a href="/notes/classical-navigation-to-reinforcement-learning/">reinforcement learning</a>, and running
              vision-language models <a href="/notes/cosmos-reason-jetson-orin-nano/">on edge hardware</a>.
            </li>
          </ul>

          <h3>Independent work</h3>
          <p>
            I built <Ext href="https://fery.ca">Fery</Ext>, a production AI assistant that answers plain-language
            questions about Canadian ferry schedules using retrieval and self-evaluation.
          </p>

          <h3>Open source</h3>
          <p>
            I created <Ext href="https://agenticros.com">AgenticROS</Ext>, which lets any AI agent (Claude, Gemini,
            OpenClaw) control and query ROS 2 robots in natural language. I also ship ML projects on{" "}
            <Ext href={LINKS.github}>GitHub</Ext> and <Ext href={LINKS.huggingface}>Hugging Face</Ext>, from visual
            product search over ~148k products to Landsat-based vegetation-loss mapping across Canada.
          </p>

          <h2>Talks and community</h2>
          <ul className="about__list">
            {TALKS.map((t) => (
              <li key={t.what}>
                <span className="about__when">{t.when}</span>
                <div>
                  <strong>{t.href ? <a href={t.href}>{t.what}</a> : t.what}</strong>
                  <span>{t.detail}</span>
                </div>
              </li>
            ))}
          </ul>
          <figure className="prose__figure">
            <img src="/img/vasi-meetup.webp" alt="Attendees of a VASI community meetup standing around the VASI banner" loading="lazy" decoding="async" />
            <figcaption>A VASI community meetup in Vancouver.</figcaption>
          </figure>

          <h2>Certifications</h2>
          <p>
            Completed through the Provincial Health Services Authority (PHSA) LearningHub. Click a certificate to view
            it full size.
          </p>
          <ul className="certs">
            {CERTS.map((c) => (
              <li key={c.title}>
                <a href={c.img} target="_blank" rel="noopener noreferrer" aria-label={`View certificate: ${c.title}`}>
                  <img src={c.img} alt={`PHSA LearningHub record of completion: ${c.title}`} loading="lazy" decoding="async" />
                </a>
                <strong>{c.title}</strong>
                <span>PHSA LearningHub · {c.issued}</span>
              </li>
            ))}
          </ul>

          <h2>Experience</h2>
          <ul className="about__list">
            {EXPERIENCE.map((e) => (
              <li key={e.org + e.period}>
                <span className="about__when">{e.period}</span>
                <div>
                  <strong>{e.role}, {e.org}</strong>
                  <span>{e.body}</span>
                </div>
              </li>
            ))}
            <li>
              <span className="about__when">Education</span>
              <div>
                <strong>{EDUCATION.degree}</strong>
                <span>{EDUCATION.school}</span>
              </div>
            </li>
          </ul>

          <h2>Field notes</h2>
          <ul className="about__list">
            {POSTS.map((p) => (
              <li key={p.slug}>
                <span className="about__when">{p.date}</span>
                <div><strong><a href={`/notes/${p.slug}/`}>{p.title}</a></strong></div>
              </li>
            ))}
          </ul>

          <h2>Work with me</h2>
          <p>
            I&apos;m currently available for freelance projects, contract roles, and consulting in AI, machine
            learning, data engineering, and robotics. I&apos;m also happy to talk about research collaborations and
            speaking. Email <a href={`mailto:${LINKS.email}`}>{LINKS.email}</a>, or see{" "}
            <a href="/#partner">the kinds of work I take on</a>.
          </p>
        </div>
      </div>
    </article>
  );
}
