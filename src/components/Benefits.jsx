import {
  Gamepad2,
  ShieldCheck,
  ChartNoAxesCombined,
  Trophy,
} from "lucide-react";

const benefits = [
  {
    title: "Interactive Learning",
    description:
      "Make learning fun through engaging activities, quizzes and challenges.",
    icon: Gamepad2,
    color: "text-blue-600",
    background: "bg-blue-100",
  },
  {
    title: "Child-Friendly Learning",
    description:
      "Age-appropriate educational content designed for young learners.",
    icon: ShieldCheck,
    color: "text-emerald-600",
    background: "bg-emerald-100",
  },
  {
    title: "Progress Tracking",
    description:
      "Help parents follow their children's learning journey and improvement.",
    icon: ChartNoAxesCombined,
    color: "text-purple-600",
    background: "bg-purple-100",
  },
  {
    title: "Rewards and Achievements",
    description:
      "Build confidence by celebrating learning milestones and accomplishments.",
    icon: Trophy,
    color: "text-amber-600",
    background: "bg-amber-100",
  },
];

export default function Benefits() {
  return (
    <section className="bg-white py-20 px-6">
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
            Why Choose GleamingKids?
          </h2>

          <p className="mt-4 text-slate-600">
            Helping young minds learn, grow and succeed.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <article
                key={benefit.title}
                className="text-center p-6"
              >
                <div
                  className={`${benefit.background} ${benefit.color} w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6`}
                >
                  <Icon size={36} />
                </div>

                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  {benefit.title}
                </h3>

                <p className="text-slate-600 leading-relaxed">
                  {benefit.description}
                </p>
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
}