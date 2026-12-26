import { Suspense, lazy, useRef, useState } from 'react';
import type { FormEvent, InputHTMLAttributes } from 'react';
import type HCaptchaWidget from '@hcaptcha/react-hcaptcha';
import { EMAIL, GITHUB_URL, LINKEDIN_URL } from '../data/links';
import { useTranslation } from '../i18n';

const HCaptcha = lazy(() => import('@hcaptcha/react-hcaptcha'));

// Public key that Web3Forms shares with every free account. Web3Forms checks the
// token on its server, once hCaptcha is turned on in the form's settings there.
const HCAPTCHA_SITE_KEY = '50b2fe65-b00b-4b9e-ad62-3ba471098be2';

const ACCESS_KEY = import.meta.env.VITE_FORM_ACCESS_KEY;

type Status = 'idle' | 'sending' | 'success' | 'error' | 'links' | 'captcha';

// Real messages rarely carry more than a few links; spam usually does.
const MAX_LINKS = 3;
const LINK = /https?:\/\/|www\./gi;

const fieldStyle =
  'mt-1.5 block w-full rounded-lg border border-field bg-surface px-3 py-2.5 focus-visible:border-accent focus-visible:outline-offset-0';

function Field({ label, ...props }: { label: string } & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block font-medium">
      {label}
      <input required className={fieldStyle} {...props} />
    </label>
  );
}

export function Contact() {
  const { language, t } = useTranslation();
  // hCaptcha is a third-party script: it loads when someone starts to write, not before.
  const [started, setStarted] = useState(false);
  const [token, setToken] = useState('');
  const captcha = useRef<HCaptchaWidget>(null);
  const [status, setStatus] = useState<Status>('idle');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    const read = (field: string) => String(values.get(field) ?? '').trim();
    // The name goes in the subject, so it has to stay on one line.
    const name = read('name').replace(/\s+/g, ' ');
    const message = read('message');

    if ((`${name} ${message}`.match(LINK) ?? []).length > MAX_LINKS) {
      setStatus('links');
      return;
    }

    if (!token) {
      setStatus('captcha');
      return;
    }

    if (!ACCESS_KEY) {
      console.error('Missing VITE_FORM_ACCESS_KEY');
      setStatus('error');
      return;
    }

    setStatus('sending');
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name,
          email: read('email'),
          message,
          'h-captcha-response': token,
          ...(values.has('botcheck') && { botcheck: true }),
          access_key: ACCESS_KEY,
          subject: `Portfolio: ${name}`,
          from_name: 'Portfolio',
        }),
      });
      const result = await response.json();
      if (!result.success) throw new Error(result.message);
      form.reset();
      setStatus('success');
    } catch (error) {
      console.error(error);
      setStatus('error');
    } finally {
      // Each token works once.
      captcha.current?.resetCaptcha();
      setToken('');
    }
  };

  return (
    <section id="contact" className="border-t border-line">
      <div className="wrap grid gap-x-16 gap-y-10 py-16 md:grid-cols-2 md:py-24">
        <div>
          <h2 className="section-title">{t.contact.title}</h2>
          <p className="mt-4 max-w-[30rem] text-lg text-soft">{t.contact.text}</p>
          <ul className="mt-6 space-y-3">
            <li>
              <a className="link" href={`mailto:${EMAIL}`}>
                {EMAIL}
              </a>
            </li>
            <li>
              <a className="link" href={LINKEDIN_URL}>
                LinkedIn
              </a>
            </li>
            <li>
              <a className="link" href={GITHUB_URL}>
                GitHub
              </a>
            </li>
          </ul>
        </div>

        <form className="space-y-5" onSubmit={handleSubmit} onFocus={() => setStarted(true)}>
          <Field label={t.contact.name} name="name" autoComplete="name" maxLength={80} />
          <Field label={t.contact.email} name="email" type="email" autoComplete="email" maxLength={120} />
          <label className="block font-medium">
            {t.contact.message}
            <textarea required name="message" rows={5} minLength={5} maxLength={3000} className={`${fieldStyle} resize-y`} />
          </label>
          {/* Web3Forms drops the message when this hidden box is ticked, which only bots do. */}
          <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} aria-hidden="true" />
          {started && (
            <div className="min-h-[78px]">
              <Suspense>
                <HCaptcha
                  key={language}
                  ref={captcha}
                  sitekey={HCAPTCHA_SITE_KEY}
                  reCaptchaCompat={false}
                  theme="dark"
                  size={window.innerWidth < 360 ? 'compact' : 'normal'}
                  languageOverride={language}
                  onVerify={(value) => {
                    setToken(value);
                    setStatus('idle');
                  }}
                  onExpire={() => setToken('')}
                  onError={() => setStatus('error')}
                />
              </Suspense>
            </div>
          )}
          <button
            type="submit"
            disabled={status === 'sending'}
            className="btn bg-accent text-page hover:bg-accent-strong disabled:opacity-60"
          >
            {status === 'sending' ? t.contact.sending : t.contact.send}
          </button>
          <p role="status" className={['error', 'links', 'captcha'].includes(status) ? 'text-danger' : 'text-accent'}>
            {status === 'success' && t.contact.success}
            {status === 'error' && t.contact.error}
            {status === 'links' && t.contact.tooManyLinks}
            {status === 'captcha' && t.contact.captcha}
          </p>
        </form>
      </div>
    </section>
  );
}
