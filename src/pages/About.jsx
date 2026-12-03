import {
  GraduationCap,
  Target,
  Eye,
  Heart,
  Lightbulb,
  ShieldCheck,
  Users,
} from "lucide-react";

const values = [
  {
    title: "Creativity",
    description:
      "Encouraging children to explore, imagine and create.",
    icon: Lightbulb,
    color: "text-amber-600",
    background: "bg-amber-100",
  },
  {
    title: "Child-Friendly Learning",
    description:
      "Prioritizing children's privacy, safety and educational needs.",
    icon: ShieldCheck,
    color: "text-emerald-600",
    background: "bg-emerald-100",
  },
  {
    title: "Inclusive Education",
    description:
      "Making learning accessible and enjoyable for every child.",
    icon: Users,
    color: "text-blue-600",
    background: "bg-blue-100",
  },
  {
    title: "Passion for Learning",
    description:
      "Inspiring curiosity and a lifelong love of learning.",
    icon: Heart,
    color: "text-rose-600",
    background: "bg-rose-100",
  },
];

export default function About() {
  return (
    <main>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">

          <GraduationCap
            size={56}
            className="text-blue-600 mx-auto mb-6"
          />

          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            About GleamingKids
          </h1>

          <p className="text-lg text-slate-600 leading-relaxed">
            We believe every child has extraordinary potential.
            Our goal is to make education exciting, accessible
            and meaningful through interactive learning
            experiences.
          </p>

        </div>
      </section>

      {/* Mission and Vision */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8">

          <article className="bg-blue-50 rounded-3xl p-8 md:p-10">
            <Target
              size={40}
              className="text-blue-600 mb-6"
            />

            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              Our Mission
            </h2>

            <p className="text-slate-600 leading-relaxed">
              To empower young learners with the knowledge,
              creativity and confidence they need to succeed
              through engaging educational activities,
              interactive lessons and practical experiences.
            </p>
          </article>

          <article className="bg-indigo-50 rounded-3xl p-8 md:p-10">
            <Eye
              size={40}
              className="text-indigo-600 mb-6"
            />

            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              Our Vision
            </h2>

            <p className="text-slate-600 leading-relaxed">
              To become a trusted global educational platform
              that inspires children to discover their
              potential, develop essential skills and build
              brighter futures.
            </p>
          </article>

        </div>
      </section>

      {/* Core Values */}
      <section className="bg-slate-50 py-20 px-6">
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
              Our Core Values
            </h2>

            <p className="text-slate-600 mt-4">
              The principles that guide everything we build.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

            {values.map((value) => {
              const Icon = value.icon;

              return (
                <article
                  key={value.title}
                  className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm"
                >
                  <div
                    className={`${value.background} ${value.color} w-16 h-16 rounded-xl flex items-center justify-center mb-5`}
                  >
                    <Icon size={32} />
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 mb-3">
                    {value.title}
                  </h3>

                  <p className="text-slate-600 leading-relaxed">
                    {value.description}
                  </p>
                </article>
              );
            })}

          </div>
        </div>
      </section>

    </main>
  );
}