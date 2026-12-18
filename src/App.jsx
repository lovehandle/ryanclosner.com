import tv from './tv.webp';

const LINKS = [
  { name: 'github', href: 'https://github.com/lovehandle', note: 'code' },
  { name: 'linkedin', href: 'https://www.linkedin.com/in/ryanclosner/', note: 'work' },
  { name: 'goodreads', href: 'https://www.goodreads.com/user/show/51674685-ryan', note: 'books' },
  { name: 'letterboxd', href: 'https://letterboxd.com/lovehandle/', note: 'films' },
];

const EMAIL = 'me@ryanclosner.com';
const YEAR = new Date().getFullYear();

function Section({ title, children }) {
  return (
    <section className="section">
      <h2>{title}</h2>
      <div className="body">{children}</div>
    </section>
  );
}

export default function App() {
  return (
    <div className="page">
      <header className="rule">
        <span>CLOSNER(1)</span>
        <span className="hide-sm">Personal Manual</span>
        <span>CLOSNER(1)</span>
      </header>

      <main>
        <figure className="crt">
          <img src={tv} alt="A figure in a plaid shirt with an old CRT television for a head, screen full of green static." width="1000" height="1000" />
          <figcaption>fig. 1 &mdash; no signal</figcaption>
        </figure>

        <Section title="NAME">
          <p>
            <strong>ryan closner</strong> &mdash; senior engineering leader, developer
          </p>
        </Section>

        <Section title="SYNOPSIS">
          <p>
            <strong>closner</strong> [<em>--lead</em>] [<em>--build</em>] [<em>--ship</em>]
          </p>
        </Section>

        <Section title="DESCRIPTION">
          <p>Twenty-plus years writing software.</p>
          <p>Builds teams. Builds systems. Still writes the code.</p>
        </Section>

        <Section title="SEE ALSO">
          <ul className="links">
            {LINKS.map(({ name, href, note }) => (
              <li key={name}>
                <a href={href} rel="me noopener">{name}(1)</a>
                <span className="dim"> &middot; {note}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section title="CONTACT">
          <p>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <span className="cursor" aria-hidden="true" />
          </p>
        </Section>
      </main>

      <footer className="rule">
        <span>ryanclosner.com</span>
        <span>{YEAR}</span>
        <span>CLOSNER(1)</span>
      </footer>
    </div>
  );
}
