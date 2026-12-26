import { Link } from 'react-router-dom';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useTranslation } from '../i18n';

export function NotFound() {
  const { t } = useTranslation();
  useDocumentTitle(`${t.notFound.title} | Fabrizzio Sana`);

  return (
    <main id="main" className="wrap min-h-[60vh] py-20">
      <h1 className="text-4xl">{t.notFound.title}</h1>
      <p className="mt-4 text-lg text-soft">{t.notFound.text}</p>
      <Link to="/" className="btn mt-8 bg-accent text-page hover:bg-accent-strong">
        {t.notFound.home}
      </Link>
    </main>
  );
}
