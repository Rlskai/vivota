import Link from "next/link";

export default function CTA() {
  return (
    <section className="bg-dark-bg py-16 lg:py-20">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <h2 className="text-3xl lg:text-4xl font-bold text-white">
          Ready to Start?
        </h2>
        <p className="text-slate-300 text-lg mt-4">
          Book a trial lesson or reach out to us on WhatsApp.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
          <Link href="/contact-us">
            <span className="inline-block px-8 py-3 bg-brand-500 text-white font-semibold rounded-full hover:bg-brand-600 transition-colors shadow-lg">
              Book a Trial Lesson
            </span>
          </Link>
          <a
            href="https://wa.me/6580357523"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="inline-block px-8 py-3 border-2 border-white text-white font-semibold rounded-full hover:bg-white hover:text-dark-bg transition-colors">
              WhatsApp Us
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
