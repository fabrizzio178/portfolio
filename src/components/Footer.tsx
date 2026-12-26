import { EMAIL, GITHUB_URL, LINKEDIN_URL } from '../data/links';

export function Footer() {
  return (
    <footer className="bg-deep text-white">
      <div className="wrap flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:justify-between">
        <p>Fabrizzio Sana, {new Date().getFullYear()}</p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 [&_a]:underline [&_a]:underline-offset-4 [&_a:focus-visible]:outline-white [&_a:hover]:decoration-2">
          <li>
            <a href={GITHUB_URL}>GitHub</a>
          </li>
          <li>
            <a href={LINKEDIN_URL}>LinkedIn</a>
          </li>
          <li>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
