import {
  Calculator,
  Code2,
  Brain,
  FlaskConical,
  ArrowRight,
} from "lucide-react";

const courses = [
  {
    id: 1,
    title: "Mathematics",
    description:
      "Master numbers, fractions, geometry and problem-solving through fun activities.",
    icon: Calculator,
    color: "text-blue-600",
    background: "bg-blue-100",
  },
  {
    id: 2,
    title: "Coding",
    description:
      "Learn programming, create games and build exciting coding projects.",
    icon: Code2,
    color: "text-emerald-600",
    background: "bg-emerald-100",
  },
  {
    id: 3,
    title: "Brain Games",
    description:
      "Challenge your mind with puzzles, logic games and exciting brain teasers.",
    icon: Brain,
    color: "text-purple-600",
    background: "bg-purple-100",
  },
  {
    id: 4,
    title: "Science",
    description:
      "Explore nature, discover amazing facts and enjoy scientific adventures.",
    icon: FlaskConical,
    color: "text-orange-600",
    background: "bg-orange-100",
  },
];

export default function LearningCards() {
  return (
    <section className="bg-slate-50 py-20 px-6">
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
            Explore Our Learning Adventures
          </h2>

          <p className="mt-4 text-slate-600">
            Discover, practice and grow at your own pace.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {courses.map((course) => {
            const Icon = course.icon;

            return (
              <article
                key={course.id}
                className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div
                  className={`${course.background} ${course.color} w-16 h-16 rounded-xl flex items-center justify-center mb-5`}
                >
                  <Icon size={32} />
                </div>

                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  {course.title}
                </h3>

                <p className="text-slate-600 leading-relaxed mb-6">
                  {course.description}
                </p>

                <button
                  type="button"
                  className={`${course.color} font-semibold flex items-center gap-2`}
                >
                  Explore Course
                  <ArrowRight size={18} />
                </button>
              </article>
            );
          })}

        </div>
      </div>
    </section>
  );
}