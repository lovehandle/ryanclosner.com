import photo from './tv.webp';

const LINKS = [
  { name: 'github', href: 'https://github.com/lovehandle' },
  { name: 'linkedin', href: 'https://www.linkedin.com/in/ryanclosner/' },
  { name: 'goodreads', href: 'https://www.goodreads.com/user/show/51674685-ryan' },
  { name: 'letterboxd', href: 'https://letterboxd.com/lovehandle/' },
];

const EMAIL = 'me@ryanclosner.com';

export default function App() {
  return (
    <main>
      <img
        className="photo"
        src={photo}
        alt="A figure in a plaid shirt with a CRT television for a head, screen full of green static."
        width="88"
        height="88"
      />
      <h1>Ryan Closner</h1>
      <p className="muted">Senior engineering leader and developer with over 20 years of experience.</p>
      <nav>
        {LINKS.map(({ name, href }, i) => (
          <span key={name}>
            {i > 0 && ' / '}
            <a href={href} rel="me noopener">{name}</a>
          </span>
        ))}
      </nav>
      <p>
        <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
      </p>
    </main>
  );
}
