import Link from 'next/link';
export default function NotFound() {
  return (
    <main className="container grid min-h-[60vh] place-items-center text-center">
      <div>
        <div className="text-7xl font-black text-[#176b4a]">404</div>
        <h1 className="mt-4 text-3xl font-black">
          This page wandered off the menu.
        </h1>
        <p className="mt-3 text-[#68766e]">
          The page you are looking for could not be found.
        </p>
        <Link href="/" className="btn mt-6">
          Back to home
        </Link>
      </div>
    </main>
  );
}
