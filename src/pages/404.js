import Head from "next/head";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const TITLE = "Página no encontrada - Onilabs";

export default function NotFoundPage() {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="robots" content="noindex" />
      </Head>
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="flex min-h-[70vh] w-full items-center justify-center px-6 py-28 text-center">
          <div className="max-w-xl">
            <p className="text-sm font-semibold text-text-secondary">Error 404</p>
            <h1 className="mt-3 text-3xl font-bold sm:text-4xl">Página no encontrada</h1>
            <p className="mt-4 text-text-secondary">
              La dirección que buscas no existe o fue movida a otro lugar.
            </p>
            <Link
              href="/"
              className="mt-8 inline-block rounded-md bg-primary px-6 py-3 font-semibold text-white transition-colors duration-hover-in ease-hover hover:bg-primary-dark focus-visible:bg-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              Volver al inicio
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
}
