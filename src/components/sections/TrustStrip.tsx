export default function TrustStrip() {
  return (
    <section className="bg-brand-50 border-y border-brand-100 py-4">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-wrap justify-center items-center gap-8 text-sm text-text-secondary font-medium">
          <span>&#10022; 95% A/B Rate</span>
          <span className="hidden sm:inline text-slate-300">|</span>
          <span>&#10022; 300+ Students Tutored</span>
          <span className="hidden sm:inline text-slate-300">|</span>
          <span>&#10022; Founded by NUS Medical Students</span>
          <span className="hidden sm:inline text-slate-300">|</span>
          <span>&#10022; 3 Min from Bishan MRT</span>
        </div>
      </div>
    </section>
  );
}
