import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft, BookOpen, Brain, CheckCircle2 } from "lucide-react";
import { apiRequest } from "../services/api";
import "./MathematicsLessons.css";

export default function BrainGamesLessons() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const childId = state?.childId;
  const childName = state?.childName;
  const [topics, setTopics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    if (!childId) {
      navigate("/dashboard", { replace: true });
      return;
    }
    let active = true;
    async function loadLessons() {
      setLoading(true);
      setError("");
      setTopics([]);
      try {
        const response = await apiRequest(
          `/subjects/brain-games/lessons?childId=${encodeURIComponent(childId)}`
        );
        if (!response.success || !Array.isArray(response.data?.topics)) {
          throw new Error("Unable to load Brain Games lessons.");
        }
        if (active) setTopics(response.data.topics);
      } catch (err) {
        if (active) setError(err.message || "Unable to load Brain Games lessons.");
      } finally {
        if (active) setLoading(false);
      }
    }
    loadLessons();
    return () => { active = false; };
  }, [childId, navigate, retryCount]);

  if (!childId) return null;
  return (
    <main className="gk-math">
      <div className="gk-math__container">
        <Link className="gk-math__back" to="/learning" state={{ childId, childName }}>
          <ArrowLeft size={18} /> Back to Learning
        </Link>
        <header className="gk-math__hero">
          <span className="gk-math__eyebrow"><Brain size={19} /> BRAIN GAMES</span>
          <h1>Explore Brain Games</h1>
          <p>Discover patterns, solve puzzles, and strengthen your thinking skills{childName ? `, ${childName}` : ""}!</p>
        </header>
        {loading && <p role="status" className="gk-math__notice">Getting your Brain Games lessons ready...</p>}
        {!loading && error && (
          <div role="alert" className="gk-math__notice gk-math__error">
            <p>We couldn't load your Brain Games lessons. Please try again.</p>
            <button type="button" onClick={() => setRetryCount(count => count + 1)}>Try Again</button>
          </div>
        )}
        {!loading && !error && (topics.length === 0 || topics.every(topic => !topic.lessons?.length)) && <p className="gk-math__notice">No Brain Games lessons are available yet. Check back soon!</p>}
        {!loading && !error && topics.filter(topic => topic.lessons?.length).map(topic => (
          <section key={topic.id} className="gk-math__topic" aria-labelledby={`topic-${topic.id}`}>
            <h2 id={`topic-${topic.id}`}><BookOpen size={24} /> {topic.title}</h2>
            <div className="gk-math__lessons">
              {topic.lessons?.map(lesson => {
                const score = Math.min(100, Math.max(0, Number(lesson.score) || 0));
                const completed = lesson.status === "COMPLETED";
                return (
                  <article key={lesson.id} className="gk-math__lesson">
                    <div className="gk-math__lesson-top">
                      <span className="gk-math__pill">Ages {lesson.minAge}–{lesson.maxAge}</span>
                      <span className="gk-math__status">{completed ? <CheckCircle2 size={16} /> : null}{completed ? "Completed" : lesson.status === "IN_PROGRESS" ? "In progress" : "Not started"}</span>
                    </div>
                    <h3>{lesson.title}</h3>
                    <p>{lesson.description}</p>
                    <span className="gk-math__questions">{lesson.activityCount} questions</span>
                    <div className="gk-math__progress-head"><span>Progress</span><strong>{score}%</strong></div>
                    <div className="gk-math__track" role="progressbar" aria-label={`${lesson.title} progress`} aria-valuenow={score} aria-valuemin={0} aria-valuemax={100}>
                      <div style={{ width: `${score}%` }} />
                    </div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center" }}>
                      <Link className="gk-math__start" to={`/learning/brain-games/${lesson.id}`} state={{ childId, childName }}>{completed ? "Review Lesson" : lesson.status === "IN_PROGRESS" ? "Continue Lesson" : "Start Lesson"} →</Link>
                      <Link className="gk-math__start" to={`/learning/brain-games/${lesson.id}/practice`} state={{ childId, childName }}>Practice Again →</Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
