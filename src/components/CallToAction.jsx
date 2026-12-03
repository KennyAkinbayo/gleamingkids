import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";

export default function CallToAction() {
  return (
    <section className="bg-slate-50 py-16 px-6">
      <div className="max-w-7xl mx-auto">

        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl px-6 py-16 md:py-20 text-center text-white">

          <div className="inline-flex items-center gap-2 bg-white/20 rounded-full px-4 py-2 mb-6">
            <Sparkles size={18} />
            <span>Start Something Amazing</span>
          </div>

          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Unlock Your Child's Full Potential
          </h2>

          <p className="text-blue-100 text-lg max-w-2xl mx-auto mb-8">
            Give your child the opportunity to explore,
            discover and develop essential skills for a
            brighter future.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">

            <Link
              to="/register"
              className="bg-white text-blue-700 px-8 py-4 rounded-xl font-bold inline-flex items-center justify-center gap-2 hover:bg-blue-50 transition-colors"
            >
              Get Started
              <ArrowRight size={20} />
            </Link>

            <Link
              to="/learning"
              className="border border-white text-white px-8 py-4 rounded-xl font-semibold hover:bg-white/10 transition-colors"
            >
              Explore Courses
            </Link>

          </div>
        </div>
      </div>
    </section>
  );
}