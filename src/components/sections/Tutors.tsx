import Image from "next/image";
import Link from "next/link";

const tutors = [
  {
    name: "Elijah Lim",
    subjects: "Chemistry, Biology",
    image: "/tutors/elijah.svg",
    href: "/elijah-lim",
  },
  {
    name: "Tenor Ong",
    subjects: "Physics, Math",
    image: "/tutors/tenor.svg",
    href: "/tenor-ong",
  },
  {
    name: "Jaryl Lee",
    subjects: "Chemistry",
    image: "/tutors/jaryl.svg",
    href: "/jaryl-lee",
  },
  {
    name: "Kaiser Tan",
    subjects: "General Paper",
    image: "/tutors/kaiser.svg",
    href: "/kaiser-tan",
  },
];

export default function Tutors() {
  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl lg:text-4xl font-bold text-text-primary text-center">
          Meet Your Tutors
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 mt-12">
          {tutors.map((tutor) => (
            <Link key={tutor.name} href={tutor.href} className="group">
              <div className="relative rounded-xl overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <Image
                  src={tutor.image}
                  alt={`${tutor.name} — ${tutor.subjects} tutor`}
                  width={400}
                  height={533}
                  loading="lazy"
                  className="w-full aspect-[3/4] object-cover"
                />
                <div className="absolute bottom-0 left-0 w-full h-1/3 bg-gradient-to-t from-amber-100/90 to-transparent flex items-end p-4">
                  <div>
                    <h3 className="text-lg font-bold text-text-primary">
                      {tutor.name}
                    </h3>
                    <p className="text-sm text-text-secondary">
                      {tutor.subjects}
                    </p>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
