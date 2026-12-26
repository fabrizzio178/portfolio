import { useState } from 'react';
import { useTranslation } from '../i18n';

type Decision = 'waiting' | 'approved' | 'rejected';
type Severity = 'high' | 'medium' | 'low';

const PR_URL = 'https://github.com/fabrizzio178/PR-agents-reviewer/pull/1';

// demo/payments.py as it is in the pull request.
const CODE = [
  '"""Demo module: intentionally flawed, used to showcase the PR review agent."""',
  '',
  'import sqlite3',
  '',
  'PAYMENT_API_KEY = "prod-key-1234567890abcdef"',
  '',
  '',
  'def find_payments(conn: sqlite3.Connection, customer_name: str) -> list[tuple]:',
  '    query = f"SELECT * FROM payments WHERE customer = \'{customer_name}\'"',
  '    return conn.execute(query).fetchall()',
  '',
  '',
  'def refund(conn: sqlite3.Connection, payment_id: int, notes=[]) -> list:',
  '    try:',
  '        conn.execute("UPDATE payments SET refunded = 1 WHERE id = ?", (payment_id,))',
  '    except Exception:',
  '        pass',
  '    notes.append(f"refunded {payment_id}")',
  '    return notes',
];

// The findings of the review published on that pull request. Two reviewers
// reported line 13, so it is listed once with the higher severity.
const FINDINGS: { line: number; severity: Severity; text: 'key' | 'sql' | 'mutable' | 'except' }[] = [
  { line: 5, severity: 'high', text: 'key' },
  { line: 9, severity: 'high', text: 'sql' },
  { line: 13, severity: 'medium', text: 'mutable' },
  { line: 16, severity: 'low', text: 'except' },
];

const severityStyle: Record<Severity, string> = {
  high: 'bg-danger text-page',
  medium: 'bg-warn text-page',
  low: 'bg-soft text-page',
};

export function AgentDemo() {
  const { t } = useTranslation();
  const [decision, setDecision] = useState<Decision>('waiting');
  // After going back to the pause, focus returns to the first choice.
  const [reopened, setReopened] = useState(false);
  const published = decision === 'approved';

  return (
    <section>
        <h2 className="text-2xl md:text-3xl">{t.demo.title}</h2>
        <p className="mt-5 max-w-[42rem] text-lg">{t.demo.text}</p>

        <div className="mt-8 grid items-start gap-6 lg:grid-cols-[1fr_19rem]">
          <figure className="order-last min-w-0 overflow-hidden rounded-xl border border-line bg-surface lg:order-first">
            <figcaption className="border-b border-line px-4 py-2.5 font-mono text-sm">{t.demo.file}</figcaption>
            <ol className="overflow-x-auto py-3 font-mono text-xs leading-6" tabIndex={0} aria-label={t.demo.file}>
              {CODE.map((code, index) => {
                const line = index + 1;
                const finding = published ? FINDINGS.find((item) => item.line === line) : undefined;
                return (
                  <li key={line}>
                    <div className={`flex w-max min-w-full pr-4 ${finding ? 'bg-mark' : ''}`}>
                      <span className="w-11 shrink-0 select-none pr-3 text-right text-soft">{line}</span>
                      <code className="whitespace-pre">{code || ' '}</code>
                    </div>
                    {finding && (
                      <p className="sticky left-0 max-w-[min(38rem,calc(100vw-2.5rem))] bg-raised px-4 py-3 pl-12 font-sans text-base leading-snug">
                        <Tag severity={finding.severity} /> {t.demo.findings[finding.text]}
                      </p>
                    )}
                  </li>
                );
              })}
            </ol>
          </figure>

          <div className="rounded-xl border border-line bg-surface p-5">
            <div aria-live="polite">
              <h3 className={`text-xl ${decision === 'waiting' ? 'text-warn' : decision === 'approved' ? 'text-accent' : ''}`}>
                {t.demo[decision]}
              </h3>
              <p className="mt-2 text-soft">{t.demo[`${decision}Text`]}</p>
            </div>

            {decision === 'waiting' ? (
              <>
                <ul className="mt-5 divide-y divide-line border-y border-line">
                  {FINDINGS.map((finding) => (
                    <li key={finding.line} className="py-3 text-base leading-snug">
                      <span className="mb-1 flex items-center gap-2 text-soft">
                        <Tag severity={finding.severity} /> {t.demo.line} {finding.line}
                      </span>
                      {t.demo.findings[finding.text]}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 grid gap-2">
                  <button type="button" autoFocus={reopened} onClick={() => setDecision('approved')} className="btn bg-accent text-page hover:bg-accent-strong">
                    {t.demo.approve}
                  </button>
                  <button type="button" onClick={() => setDecision('rejected')} className="btn border border-field hover:border-ink hover:bg-raised">
                    {t.demo.reject}
                  </button>
                </div>
              </>
            ) : (
              <button
                type="button"
                autoFocus
                onClick={() => {
                  setReopened(true);
                  setDecision('waiting');
                }}
                className="btn mt-5 border border-field hover:border-ink hover:bg-raised"
              >
                {t.demo.again}
              </button>
            )}
          </div>
        </div>

        <p className="mt-6">
          <a href={PR_URL} className="link">
            {t.demo.linkPr}
          </a>
        </p>
    </section>
  );
}

function Tag({ severity }: { severity: Severity }) {
  const { t } = useTranslation();
  return (
    <span className={`inline-block rounded px-1.5 text-sm font-semibold leading-5 ${severityStyle[severity]}`}>
      {t.demo.severity[severity]}
    </span>
  );
}
