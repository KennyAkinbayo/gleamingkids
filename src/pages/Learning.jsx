import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { apiRequest } from "../services/api";
import { ArrowRight, Check, GraduationCap, Target, Trophy, Users } from "lucide-react";
import "./Learning.css";

// Static design preview: all names, progress, badges and goals are sample data.
 
const subjects = [
  { name: "Mathematics", image: "math", description: "Master numbers, fractions, geometry and problem-solving through fun activities.", theme: "math" },
  { name: "Coding", image: "coding", description: "Learn programming, create games and build exciting projects.", theme: "coding" },
  { name: "Brain Games", image: "brain", description: "Challenge your mind with puzzles, logic games and exciting brain teasers.", theme: "brain" },
  { name: "Science", image: "science", description: "Explore nature, discover amazing facts and enjoy hands-on experiments.", theme: "science" },
];
const achievements = [
  { icon: "🌟", label: "First Lesson" },
  { icon: "💻", label: "Junior Coder" },
  { icon: "🎯", label: "Problem Solver" },
  { icon: "📖", label: "Active Learner" },
];
const goals = [
  { label: "Complete 3 lessons", done: true },
  { label: "Practice a coding activity", done: false },
  { label: "Solve 5 math problems", done: false },
];
const art = (name) => `/learning-art/${name}.webp`;

export default function Learning() {
  const location = useLocation();
  const navigate = useNavigate();
  const childId = location.state?.childId;

  const [childName, setChildName] = useState("");
  const [loadingChild, setLoadingChild] = useState(true);
  const [childError, setChildError] = useState("");

  const [lessonProgress, setLessonProgress] = useState([]);
const [loadingProgress, setLoadingProgress] = useState(true);
const [progressError, setProgressError] = useState("");

const [totalLessons, setTotalLessons] = useState(0);
const [completionPercentage, setCompletionPercentage] = useState(0);

  useEffect(() => {
    let active = true;
    if (!childId) {
      navigate("/dashboard", { replace: true });
      return () => { active = false; };
    }
    async function verifyChild() {
      try {
        const result = await apiRequest("/children");
        const children = Array.isArray(result.data) ? result.data : [];
        const child = children.find((item) => String(item.id) === String(childId));
        if (!child) throw new Error("This child profile could not be found.");
        if (active) setChildName(child.firstName);
      } catch (error) {
        if (active) setChildError(error.message || "Unable to load child profile.");
      } finally {
        if (active) setLoadingChild(false);
      }
    }
    verifyChild();
    return () => { active = false; };
  }, [childId, navigate]);


useEffect(() => {
  let active = true;

  if (!childId) return;

  async function loadProgress() {
    setLoadingProgress(true);
    setProgressError("");
    setLessonProgress([]);

    try {
      const result = await apiRequest(
        `/children/${childId}/progress`
      );

      if (!result.success) {
        throw new Error("Unable to retrieve learning progress.");
      }

      console.log(
  "GleamingKids progress:",
  result.data?.childName,
  result.data?.progress
);

      if (active) {
  setLessonProgress(
    Array.isArray(result.data?.progress)
      ? result.data.progress
      : []
  );

  setTotalLessons(result.data?.totalLessons ?? 0);
  setCompletionPercentage(result.data?.completionPercentage ?? 0);
}
    } catch (error) {
      if (active) {
        setProgressError(
          error.message || "Unable to load learning progress."
        );
      }
    } finally {
      if (active) {
        setLoadingProgress(false);
      }
    }
  }

  loadProgress();

  return () => {
    active = false;
  };
}, [childId]);

  const completedLessons = lessonProgress.filter(
  (item) => item.status === "COMPLETED"
).length;

const startedLessons = lessonProgress.filter(
  (item) => item.status === "IN_PROGRESS"
).length;

  if (!childId) return null;
  if (loadingChild) return <main className="gk-learning"><p role="status" style={{padding:32}}>Loading learner...</p></main>;
  if (childError) return (
    <main className="gk-learning" style={{padding:32}}>
      <p role="alert">{childError}</p>
      <Link to="/dashboard">Return to Parent Dashboard</Link>
    </main>
  );

  return (
    <main className="gk-learning">
      {/* Existing Navbar and Footer are provided by App.jsx. */}
      <section className="gk-learning__hero" aria-labelledby="gk-learning-title">
        <div className="gk-learning__hero-inner">
          <div className="gk-learning__kid"><img src={art("hero-kid")} alt="Happy child learning on a laptop" /></div>
          <div className="gk-learning__hero-copy">
            <p className="gk-learning__greeting">Welcome back, {childName}! 👋</p>
            <h1 id="gk-learning-title">Choose a Subject and Continue Your Learning Adventure</h1>
            <p>Build skills, solve problems, create, and explore at your own pace.</p>
          </div>
          <img className="gk-learning__rocket" src={art("hero-rocket")} alt="" aria-hidden="true" />
          <aside className="gk-learning__progress" aria-label="Learning progress">
            <h2>Your Learning Progress</h2>
            <div className="gk-learning__progress-main">
              <div
  className="gk-learning__ring"
  style={{ "--gk-progress": `${completionPercentage}%` }}
>
  <span>{completionPercentage}%</span>
</div>
              <div className="gk-learning__progress-label">Lessons Completed<strong>{completedLessons} of {totalLessons}</strong></div>
            </div>
            <div className="gk-learning__bar">
  <span style={{ width: `${completionPercentage}%` }} />
</div>
            <div className="gk-learning__continue">Continue Learning <ArrowRight size={18} /></div>
         
          </aside>
        </div>
      </section>

      <div className="gk-learning__content">
        <div className="gk-learning__section-head">
          <h2><GraduationCap size={34} /> Explore Our Learning Paths</h2>
          <span className="gk-learning__age"><Users size={18} /> Ages 7–10</span>
        </div>
        <div className="gk-learning__subjects">
          {subjects.map((subject) => (
            <article className={`gk-learning__subject gk-learning__subject--${subject.theme}`} key={subject.name}>
              <img src={art(subject.image)} alt="" />
              <div className="gk-learning__subject-body">
                <h3>{subject.name}</h3>
                <p>{subject.description}</p>
                {["Mathematics", "Coding", "Brain Games"].includes(subject.name) ? (
                  <button type="button" className="gk-learning__explore"
                   onClick={() => navigate(
  subject.name === "Coding"
    ? "/learning/coding"
    : subject.name === "Brain Games"
      ? "/learning/brain-games"
      : "/learning/mathematics",
  { state: { childId, childName } }
)}>
                    Explore Course <ArrowRight size={18} />
                  </button>
                ) : (
                  <div className="gk-learning__explore" aria-disabled="true">Coming Soon</div>
                )}
              </div>
            </article>
          ))}
        </div>
        <div className="gk-learning__bottom">
          <section className="gk-learning__panel">
            <h2><Trophy size={30} color="#e9a600" /> Your Achievements</h2>
            <div className="gk-learning__badges">
              {achievements.map((item) => <div className="gk-learning__badge" key={item.label}><span>{item.icon}</span><strong>{item.label}</strong></div>)}
            </div>
            <small>Sample achievements for design review</small>
          </section>
          <section className="gk-learning__panel gk-learning__goals-panel">
            <h2><Target size={30} color="#f04467" /> This Week’s Goals</h2>
            <div className="gk-learning__goals">
              {goals.map((goal) => <div className="gk-learning__goal" key={goal.label}><span className={goal.done ? "is-done" : ""}>{goal.done && <Check size={15} />}</span>{goal.label}</div>)}
              <div className="gk-learning__goal-progress"><div className="gk-learning__bar"><span style={{ width: "33.33%" }} /></div><strong>1 of 3 completed</strong></div>
            </div>
            <img className="gk-learning__goal-kid" src={art("goal-kid")} alt="" aria-hidden="true" />
            <small>Sample weekly goals for design review</small>
          </section>
        </div>
      </div>
    </main>
  );
}
