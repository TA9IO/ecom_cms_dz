import { Button } from "@/components/ui/button";
import { useTranslation } from "react-i18next";
import { Link, useLocation } from "react-router-dom";

export default function ErrorPage() {
  const location = useLocation();
  const error = location.state?.error || {};

  console.error(error);
  const { t } = useTranslation()
  return (
    <section className="">
      <div className="py-8 px-4 mx-auto max-w-screen-xl lg:py-16 lg:px-6">
        <div className="mx-auto max-w-screen-sm text-center">
          <h1 className="mb-4 text-7xl tracking-tight font-extrabold lg:text-9xl text-primary-600 dark:text-primary-500">404</h1>
          <p className="mb-4 text-3xl tracking-tight font-bold md:text-4xl">{t('store404Page.title')}</p>
          <p className="mb-4 text-lg font-light">{t('store404Page.description')}</p>
          <p className="mb-4 text-lg font-light">{t('store404Page.errorText')} </p>
          <div className="flex items-center justify-center gap-4" >
            <Button asChild>
              <Link to="/" className="inline-flex focus:ring-4 focus:outline-none focus:ring-primary-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:focus:ring-primary-900 my-4">
                {t('store404Page.backToHomepage')}
              </Link>

            </Button>
            <Button disabled >
              <Link to="/#footer" className="inline-flex focus:ring-4 focus:outline-none focus:ring-primary-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:focus:ring-primary-900 my-4">
                {t('store404Page.contactSupport')}
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
