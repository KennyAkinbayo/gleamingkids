import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { apiRequest } from "../services/api";
import "./MathematicsQuestions.css";
 

export default function BrainGamesQuestions() {
  const { lessonId } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();
  const childId = state?.childId;
  const childName = state?.childName;
  const [data, setData] = useState(null);
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState(null);
  const [busy, setBusy] = useState(false);
  const [reviewMode, setReviewMode] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    if (!childId) { navigate("/dashboard", { replace: true }); return; }
    let active = true;
    (async () => {
      try {
        const result = await apiRequest(`/lessons/${encodeURIComponent(lessonId)}/questions?childId=${encodeURIComponent(childId)}`);
        if (!result.success || !result.data) throw new Error(result.message || "Could not load questions");
        if (active) {
          setData(result.data);
          const next = result.data.questions.findIndex(q => !q.completed);
          setIndex(next === -1 ? 0 : next);
          setReviewMode(next === -1 && result.data.questions.length > 0);
        }
      } catch (e) { if (active) setError(e.message); }
    })();
    return () => { active = false; };
  }, [childId, lessonId, navigate]);
  if (!childId) return null;
  const questions = data?.questions || [];
  const current = questions[index];
  const done = questions.filter(q => q.completed).length;
  const allDone = questions.length > 0 && done === questions.length;
  async function submit(e) {
    e.preventDefault();
    if (!answer || busy || current?.completed) return;
    setBusy(true); setError("");
    try {
      const result = await apiRequest("/activities/submit", { method: "POST", body: JSON.stringify({ childId, activityId: current.id, answer }) });
      if (!result.success) throw new Error(result.message || "Could not save answer");
      setFeedback(result);
      if (result.isCorrect) {
        setData(previous => ({ ...previous, questions: previous.questions.map(q => q.id === current.id ? { ...q, completed: true } : q), progress: result.progress }));
      }
    } catch (e) { setError(e.message); }
    finally { setBusy(false); }
  }
  function nextQuestion() {
    const next = questions.findIndex((q, i) => i > index && !q.completed);
    const earlier = questions.findIndex(q => !q.completed);
    setIndex(next >= 0 ? next : earlier >= 0 ? earlier : index);
    setAnswer(""); setFeedback(null);
  }
  return <main className="gk-questions"><div className="gk-questions__wrap">
    <Link to="/learning/brain-games" state={{ childId, childName }}>← Back to Brain Games</Link>
    <header><span>BRAIN GAMES</span><h1>{data?.lesson.title || "Lesson Questions"}</h1><p>Practice one question at a time.</p></header>
    {error && <p role="alert" className="gk-questions__error">{error}</p>}
    {!data && !error && <p>Loading questions...</p>}
    {data && questions.length === 0 && <p>No questions are available yet.</p>}
    {data && questions.length > 0 && <section className="gk-questions__card">
      <div className="gk-questions__meta"><span>{done} of {questions.length} completed</span><strong>{Math.round(done / questions.length * 100)}%</strong></div>
      <div className="gk-questions__track"><span style={{ width: `${done / questions.length * 100}%` }} /></div>
      {allDone && !reviewMode ? <div role="status"><h2>🎉 Lesson completed!</h2><p>You've answered every question correctly.</p><button type="button" className="gk-questions__button" onClick={() => { setIndex(0); setReviewMode(true); }}>Review questions</button> <Link className="gk-questions__button" to="/learning/brain-games" state={{ childId, childName }}>Return to lessons</Link></div> : reviewMode ? <div>
        <p className="gk-questions__count">Review: Question {index + 1} of {questions.length}</p>
        <h2>{current.question}</h2>
        <p>✓ Completed — read-only review</p>
        <div role="list" aria-label="Answer options">{current.options.map(o => <div role="listitem" key={o.id} className="gk-questions__option"><span>{o.id}. {o.text}</span></div>)}</div>
        <p>Answers are not shown in this review because the current API does not return saved answer selections.</p>
        <div className="gk-questions__review-actions">
          <button type="button" className="gk-questions__button gk-questions__review-step" disabled={index === 0} onClick={() => setIndex(i => i - 1)}>Previous</button>
          <button type="button" className="gk-questions__button gk-questions__review-step" disabled={index === questions.length - 1} onClick={() => setIndex(i => i + 1)}>Next</button>
          <Link className="gk-questions__button" to="/learning/brain-games" state={{ childId, childName }}>Return to lessons</Link>
        </div>
      </div> : <>
        <p className="gk-questions__count">Question {index + 1} of {questions.length}</p>
        <h2>{current.question}</h2>
        {current.completed ? <div><p>✓ Already completed</p><button className="gk-questions__button" onClick={nextQuestion}>Next unanswered question</button></div> : <form onSubmit={submit}>
          <fieldset disabled={busy || feedback?.isCorrect}><legend className="sr-only">Choose an answer</legend>
            {current.options.map(o => <label key={o.id} className={`gk-questions__option ${answer === o.id ? "selected" : ""}`}><input type="radio" name="answer" value={o.id} checked={answer === o.id} onChange={() => { setAnswer(o.id); setFeedback(null); }} /> <span>{o.text}</span></label>)}
          </fieldset>
          {!current.options.length && <p role="alert">This question has no available answer options.</p>}
          {!feedback?.isCorrect && <button className="gk-questions__button" type="submit" disabled={!answer || busy || !current.options.length}>{busy ? "Checking..." : "Check answer"}</button>}
        </form>}
        {feedback && <div role="status" className={`gk-questions__feedback ${feedback.isCorrect ? "correct" : ""}`}><strong>{feedback.message}</strong>{feedback.isCorrect && <button className="gk-questions__button" onClick={nextQuestion}>Continue</button>}</div>}
      </>}
    </section>}
  </div></main>;
}
