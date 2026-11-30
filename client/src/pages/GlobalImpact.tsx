import Layout from '@/components/Layout';
import { useTranslation } from "react-i18next"; // Import useTranslation

export default function Page() {
  const { t } = useTranslation(); // Use useTranslation hook
  return (
    <Layout>
      <div className="container py-12">
        <h1 className="text-4xl font-bold">{t('about.under_construction_title')}</h1>
        {/* TODO: Implement page */}
      </div>
    </Layout>
  );
}
