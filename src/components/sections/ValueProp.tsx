import Image from "next/image";

const cards = [
  {
    icon: "/lotus.svg",
    title: "Calm Over Cram",
    body: "We pace your work so you avoid last-minute panic. Steady progress, not stressful sprints.",
  },
  {
    icon: "/trophy.svg",
    title: "Small Wins That Compound",
    body: 'Short check-ins and clear biweekly targets — not just "do more papers."',
  },
  {
    icon: "/student.svg",
    title: "Student First",
    body: "We track your progress, habits, and workload together to help you improve without burning out.",
  },
];

export default function ValueProp() {
  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl lg:text-4xl font-bold text-text-primary text-center">
          The Vivota Difference
        </h2>
        <p className="text-text-secondary text-lg text-center mt-4 max-w-2xl mx-auto">
          You don&apos;t need more notes. You need a simple plan, quick help
          when you&apos;re stuck, and a trusted senior who knows how you&apos;re
          doing.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {cards.map((card) => (
            <div
              key={card.title}
              className="bg-surface-light rounded-xl p-8 border border-surface-border"
            >
              <Image
                src={card.icon}
                alt=""
                width={40}
                height={40}
                className="mb-4"
              />
              <h3 className="text-xl font-semibold text-text-primary">
                {card.title}
              </h3>
              <p className="text-text-secondary mt-2">{card.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
