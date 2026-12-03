import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Code2,
  Calculator,
  Brain,
  Sparkles
} from 'lucide-react'

function Hero() {
  return (
    <section className="bg-gradient-to-br from-blue-50 via-white to-indigo-100">
      <div className="max-w-7xl mx-auto px-6 py-20 lg:py-28 grid lg:grid-cols-2 gap-12 items-center">

        {/* Left section */}
        <div>
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
            <Sparkles size={18} />
            Learn. Explore. Create.
          </div>

          <h1 className="text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight">
            Little Learners.
            <span className="block text-blue-600">
              Big Futures.
            </span>
          </h1>

          <p className="mt-6 text-lg text-slate-600 leading-relaxed">
            Empower your child's future through fun,
            interactive learning adventures in mathematics,
            coding and brain games.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/register"
              className="inline-flex items-center gap-2 bg-blue-600 text-white px-7 py-4 rounded-xl font-semibold hover:bg-blue-700 transition"
            >
              Start Learning
              <ArrowRight size={20} />
            </Link>

            <Link
              to="/learning"
              className="border-2 border-blue-600 text-blue-600 px-7 py-4 rounded-xl font-semibold hover:bg-blue-50 transition"
            >
              Explore Courses
            </Link>
          </div>

          <p className="mt-6 text-sm text-slate-500">
            Designed for curious young minds.
          </p>
        </div>

        {/* Right section */}
        <div className="grid grid-cols-2 gap-5">

          <div className="bg-blue-600 text-white rounded-3xl p-8 shadow-lg">
            <Calculator size={48} />
            <h3 className="text-xl font-bold mt-5">
              Mathematics
            </h3>
            <p className="mt-2 text-blue-100">
              Discover the power of numbers.
            </p>
          </div>

          <div className="bg-emerald-500 text-white rounded-3xl p-8 shadow-lg">
            <Code2 size={48} />
            <h3 className="text-xl font-bold mt-5">
              Coding
            </h3>
            <p className="mt-2 text-emerald-50">
              Create amazing things with code.
            </p>
          </div>

          <div className="bg-purple-600 text-white rounded-3xl p-8 shadow-lg">
            <Brain size={48} />
            <h3 className="text-xl font-bold mt-5">
              Brain Games
            </h3>
            <p className="mt-2 text-purple-100">
              Think, solve and discover.
            </p>
          </div>

          <div className="bg-amber-400 text-slate-900 rounded-3xl p-8 shadow-lg">
            <Sparkles size={48} />
            <h3 className="text-xl font-bold mt-5">
              Build Confidence
            </h3>
            <p className="mt-2">
              Learn something new every day.
            </p>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Hero