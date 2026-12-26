export default function Loading() {
  return (
    <main className="container grid min-h-[55vh] place-items-center">
      <div className="text-center">
        <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-[#dce8dc] border-t-[#176b4a]" />
        <p className="mt-4 text-sm text-[#68766e]">
          Preparing your CaterPro experience…
        </p>
      </div>
    </main>
  );
}
