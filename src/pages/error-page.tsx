import { Button } from "@/components/ui/button";
import { Link, useLocation } from "react-router-dom";

export default function ErrorPage() {
  const location = useLocation();
  const error = location.state?.error || {};

  console.error(error);

  return (
    <section className="">
      <div className="py-8 px-4 mx-auto max-w-screen-xl lg:py-16 lg:px-6">
        <div className="mx-auto max-w-screen-sm text-center">
          <h1 className="mb-4 text-7xl tracking-tight font-extrabold lg:text-9xl text-primary-600 dark:text-primary-500">404</h1>
          <p className="mb-4 text-3xl tracking-tight font-bold md:text-4xl">Error - Invalid Store ID 🤔</p>
          <p className="mb-4 text-lg font-light">Sorry, the ID provided for the store is invalid or does not exist. </p>
          <p className="mb-4 text-lg font-light">If you believe this is an error, please contact support for assistance. </p>
          <Button asChild>
          <Link to="/" className="inline-flex focus:ring-4 focus:outline-none focus:ring-primary-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:focus:ring-primary-900 my-4">Back to Homepage</Link>

          </Button>
          <Button>
          <Link to="/" className="inline-flex focus:ring-4 focus:outline-none focus:ring-primary-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:focus:ring-primary-900 my-4">Contact Support</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
