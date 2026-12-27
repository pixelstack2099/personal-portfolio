import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="animate-fade-up mx-auto flex max-w-xl flex-col items-center justify-center px-4 py-28 text-center sm:px-6">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#6f695f] dark:text-[#8f8a7f]">
        Error 404
      </p>
      <h1 className="mt-3 font-serif text-4xl font-medium tracking-tight text-[#35332e] dark:text-[#ddd8cd]">
        Page not found
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-[#676258] dark:text-[#a19c91]">
        The page you&apos;re looking for doesn&apos;t exist. Return home to continue browsing.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#3f5349] px-6 py-2.5 text-sm font-medium text-[#f5f1e9] transition-colors hover:bg-[#4a6b5d] dark:bg-[#ddd8cd] dark:text-[#171614] dark:hover:bg-[#90ad9f]"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Home
      </Link>
    </div>
  );
}
