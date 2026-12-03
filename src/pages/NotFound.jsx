import { Link } from "react-router-dom";
import {
  Home,
  BookOpen,
  Compass,
} from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-[75vh] bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center px-6 py-16">

      <div className="max-w-2xl text-center">

        <div className="bg-blue-100 text-blue-600 w-24 h-24 rounded-3xl flex items-center justify-center mx-auto mb-6">
          <Compass size={52} />
        </div>

        <h1 className="text-7xl sm:text-9xl font-extrabold text-blue-600 mb-4">
          404
        </h1>

        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-5">
          Oops! You've Lost Your Way
        </h2>

        <p className="text-lg text-slate-600 max-w-lg mx-auto mb-8">
          The page you are looking for may have moved,
          been removed or does not exist. But your learning
          adventure doesn't have to stop here!
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4">

          <Link
            to="/"
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-4 rounded-xl inline-flex items-center justify-center gap-2 transition-colors"
          >
            <Home size={20} />
            Back to Home
          </Link>

          <Link
            to="/learning"
            className="bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 font-semibold px-6 py-4 rounded-xl inline-flex items-center justify-center gap-2 transition-colors"
          >
            <BookOpen size={20} />
            Explore Learning
          </Link>

        </div>

        <p className="text-sm text-slate-500 mt-10">
          Every great adventure has a few unexpected turns.
        </p>

      </div>
    </main>
  );
}