import Image from "next/image";
import Link from "next/link";

const subjects = [
  { name: "Physics", icon: "/physics.svg", href: "/physics" },
  { name: "Chemistry", icon: "/chemistry.svg", href: "/chemistry" },
  { name: "Biology", icon: "/biology.svg", href: "/biology" },
  { name: "Math", icon: "/math.svg", href: "/math" },
  { name: "General Paper", icon: "/gp.svg", href: "/general-paper" },
];

export default function Subjects() {
  return (
    <section className="bg-surface-light py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl lg:text-4xl font-bold text-text-primary text-center">
          Our JC Courses
        </h2>
        <p className="text-text-secondary text-center mt-4">
          5 subjects taught in-depth by our Content Experts
        </p>

        <div className="grid grid-cols-2 lg:grid-cols-5 gap-6 mt-12">
          {subjects.map((subject) => (
            <Link key={subject.name} href={subject.href} className="group">
              <div className="bg-white rounded-xl shadow-sm border border-surface-border p-6 text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                <Image
                  src={subject.icon}
                  alt={subject.name}
                  width={80}
                  height={80}
                  className="mx-auto mb-4"
                  loading="lazy"
                />
                <h3 className="text-lg font-semibold text-text-primary">
                  {subject.name}
                </h3>
                <span className="text-brand-500 text-sm font-medium mt-2 inline-block group-hover:underline">
                  Learn More &rarr;
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
