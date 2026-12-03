import { BookOpen, ExternalLink } from "lucide-react";

const books = [
  {
    id: 1,
    title: "Math Made Easy",
    category: "Mathematics",
    description:
      "Build mathematical confidence through fun exercises and activities.",
    background: "bg-blue-100",
    color: "text-blue-600",
    amazonUrl: "",
  },
  {
    id: 2,
    title: "My First Coding Adventure",
    category: "Coding",
    description:
      "Discover JavaScript through exciting lessons and hands-on projects.",
    background: "bg-emerald-100",
    color: "text-emerald-600",
    amazonUrl: "",
  },
  {
    id: 3,
    title: "Ocean Animals Coloring Book",
    category: "Creativity",
    description:
      "Explore the underwater world through fun coloring activities.",
    background: "bg-purple-100",
    color: "text-purple-600",
    amazonUrl: "",
  },
  {
    id: 4,
    title: "Jungle Friends Coloring Book",
    category: "Creativity",
    description:
      "Discover amazing jungle animals while developing creative skills.",
    background: "bg-amber-100",
    color: "text-amber-600",
    amazonUrl: "",
  },
];

export default function Books() {
  return (
    <main>
      <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-16 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <BookOpen
            size={48}
            className="text-blue-600 mx-auto mb-6"
          />

          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-5">
            Discover Our Educational Books
          </h1>

          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Inspire creativity, build confidence and make
            learning enjoyable beyond the screen.
          </p>
        </div>
      </section>

      <section className="bg-slate-50 py-16 px-6">
        <div className="max-w-7xl mx-auto">

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

            {books.map((book) => (
              <article
                key={book.id}
                className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 flex flex-col hover:shadow-lg transition-shadow"
              >
                <div
                  className={`${book.background} ${book.color} h-56 flex items-center justify-center`}
                >
                  <BookOpen size={72} />
                </div>

                <div className="p-6 flex flex-col flex-1">

                  <span
                    className={`${book.color} text-sm font-semibold mb-3`}
                  >
                    {book.category}
                  </span>

                  <h2 className="text-xl font-bold text-slate-900 mb-3">
                    {book.title}
                  </h2>

                  <p className="text-slate-600 mb-6 flex-1">
                    {book.description}
                  </p>

                  {book.amazonUrl ? (
                    <a
                      href={book.amazonUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-amber-400 hover:bg-amber-500 text-slate-900 font-semibold rounded-xl px-4 py-3 flex items-center justify-center gap-2"
                    >
                      View on Amazon
                      <ExternalLink size={18} />
                    </a>
                  ) : (
                    <button
                      disabled
                      className="bg-slate-100 text-slate-500 rounded-xl px-4 py-3 cursor-not-allowed"
                    >
                      Coming Soon
                    </button>
                  )}

                </div>
              </article>
            ))}

          </div>
        </div>
      </section>
    </main>
  );
}