import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] items-center justify-center bg-snow px-4 py-20 text-center">
      <div className="max-w-md">
        <p className="font-mono text-sm font-semibold text-precision">404</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-ink">
          Страница не найдена
        </h1>
        <p className="mt-3 text-sm text-slate-body">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-precision px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-precision-hover"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          На главную / Home
        </Link>
      </div>
    </section>
  );
}
