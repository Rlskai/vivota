import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="bg-dark-bg relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Vivota Education
            </h1>
            <p className="text-lg lg:text-xl text-slate-300 mt-4">
              Founded and Taught by
              <span className="text-brand-400 font-semibold block">
                Singapore Medical Students
              </span>
            </p>
            <p className="text-slate-400 mt-2">
              JC Education Centre &middot; 3 minutes from Bishan MRT
            </p>

            <div className="flex gap-8 mt-8">
              <div>
                <span className="text-3xl font-bold text-brand-400">95%</span>
                <span className="block text-sm text-slate-400">
                  A/B Rate (3 years)
                </span>
              </div>
              <div>
                <span className="text-3xl font-bold text-brand-400">300+</span>
                <span className="block text-sm text-slate-400">
                  Students Tutored
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 mt-8">
              <Link href="/sample-notes">
                <span className="inline-block px-8 py-3 bg-brand-500 text-white font-semibold rounded-full hover:bg-brand-600 transition-colors shadow-lg">
                  View Sample Notes
                </span>
              </Link>
              <Link href="/class-schedule">
                <span className="inline-block px-8 py-3 border-2 border-white text-white font-semibold rounded-full hover:bg-white hover:text-dark-bg transition-colors">
                  Class Schedule
                </span>
              </Link>
            </div>
          </div>

          <div>
            <Image
              src="/hero.jpg"
              alt="Vivota Education classroom with students and tutors"
              width={800}
              height={600}
              priority
              className="rounded-2xl shadow-2xl object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
