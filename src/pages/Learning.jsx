import LearningCards from "../components/LearningCards";
import { BookOpen } from "lucide-react";

export default function Learning() {
  return (
    <main>
      <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-16 px-6">
        <div className="max-w-7xl mx-auto text-center">

          <div className="bg-blue-100 text-blue-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <BookOpen size={32} />
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-5">
            Your Learning Adventure Starts Here
          </h1>

          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Explore exciting subjects, discover new skills
            and become a confident learner, one lesson at a time.
          </p>

        </div>
      </section>

      <LearningCards />
    </main>
  );
}