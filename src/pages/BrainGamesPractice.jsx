import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { apiRequest } from "../services/api";
import "./MathematicsQuestions.css";

export default function BrainGamesPractice() {
  const { lessonId } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();
  const childId = state?.childId;
  const childName = state?.childName;
  const [session, setSession] = useState(null);
  const [index, setIndex] = useState(0);
  const [selection, setSelection] = useState("");
  const [feedback, setFeedback] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [correct, setCorrect] = useState(0);

  async function begin() {
    if (!childId) return;
    setLoading(true); setError(""); setSession(null); setIndex(0);
    setSelection(""); setFeedback(null); setCorrect(0);
    try {
      const result = await apiRequest("/practice/start", {
        method: "POST", body: JSON.stringify({ childId, lessonId }),
      });
      if (!result.success || !result.data?.sessionId || result.data.questions?.length !== 10) {
        throw new Error("Unable to start a 10-question practice session.");
      }
      setSession(result.data);
    } catch (e) { setError(e.message || "Unable to start practice."); }
    finally { setLoading(false); }
  }

  useEffect(() => {
    if (!childId) { navigate("/dashboard", { replace: true }); return; }
    let active = true;
    (async () => {
      try {
        const result = await apiRequest("/practice/start", {
          method: "POST", body: JSON.stringify({ childId, lessonId }),
        });
        if (!result.success || !result.data?.sessionId || result.data.questions?.length !== 10) {
          throw new Error("Unable to start a 10-question practice session.");
        }
        if (active) setSession(result.data);
      } catch (e) { if (active) setError(e.message || "Unable to start practice."); }
      finally { if (active) setLoading(false); }
    })();
    return () => { active = false; };
  }, [childId, lessonId, navigate]);

  if (!childId) return null;
  const questions = session?.questions || [];
  const question = questions[index];
  const finished = session && index >= questions.length;
  async function submit(event) {
    event.preventDefault();
    if (!question || !selection || busy || feedback) return;
    setBusy(true); setError("");
    try {
      const result = await apiRequest("/practice/answer", {
        method: "POST",
        body: JSON.stringify({ sessionId: session.sessionId, questionId: question.id, answer: selection }),
      });
      if (!result.success || !result.data) throw new Error("Could not submit answer.");
      setFeedback(result.data);
      setCorrect(result.data.correct);
    } catch (e) { setError(e.message || "Could not submit answer."); }
    finally { setBusy(false); }
  }
  function advance() { setIndex(i => i + 1); setSelection(""); setFeedback(null); setError(""); }
  return <main className="gk-questions"><div className="gk-questions__wrap">
    <Link to="/learning/brain-games" state={{ childId, childName }}>← Back to Brain Games</Link>
    <header><span>BRAIN GAMES · PRACTICE AGAIN</span><h1>Practice Your Brain Games Skills</h1><p>10 new challenges. Your completed lessons stay completed!</p></header>
    {loading && <p role="status">Preparing your practice questions...</p>}
    {error && <p role="alert" className="gk-questions__error">{error}</p>}
    {!loading && !session && <button type="button" className="gk-questions__button" onClick={begin}>Try again</button>}
    {session && <section className="gk-questions__card">
      {finished ? <div role="status">
        <h2>🎉 Practice complete!</h2>
        <p>You answered <strong>{correct} out of {questions.length}</strong> correctly ({Math.round(correct / questions.length * 100)}%).</p>
        <p>Your original lesson completion has not changed.</p>
        <button type="button" className="gk-questions__button" onClick={begin} disabled={loading}>Practice Again</button>{" "}
        <Link className="gk-questions__button" to="/learning/brain-games" state={{ childId, childName }}>Return to lessons</Link>
      </div> : <>
        <div className="gk-questions__meta"><span>Question {index + 1} of {questions.length}</span><strong>{correct} correct</strong></div>
        <div className="gk-questions__track"><span style={{ width: `${(index + (feedback ? 1 : 0)) / questions.length * 100}%` }} /></div>
        <p className="gk-questions__count">{question.difficulty || "Practice"}</p>
        <h2>{question.question || question.title}</h2>
        <form onSubmit={submit}>
          <fieldset disabled={busy || Boolean(feedback)}><legend className="sr-only">Choose an answer</legend>
            {Array.isArray(question.options) && question.options.map(option => <label key={option.id} className={`gk-questions__option ${selection === option.id ? "selected" : ""}`}>
              <input type="radio" name="practice-answer" value={option.id} checked={selection === option.id} onChange={() => setSelection(option.id)} />
              <span>{option.text}</span>
            </label>)}
          </fieldset>
          {!feedback && <button type="submit" className="gk-questions__button" disabled={busy || !selection}>{busy ? "Checking..." : "Check answer"}</button>}
        </form>
        {feedback && <div role="status" className={`gk-questions__feedback ${feedback.isCorrect ? "correct" : ""}`}>
          <strong>{feedback.isCorrect ? "Correct! Great job!" : "Not quite. Keep learning!"}</strong>
          {!feedback.isCorrect && <p>Correct answer: {question.options.find(o => o.id === feedback.correctOptionId)?.text || feedback.correctOptionId}</p>}
          {feedback.explanation && <p>{feedback.explanation}</p>}
          <button type="button" className="gk-questions__button" onClick={advance}>{index === questions.length - 1 ? "See my score" : "Next question"}</button>
        </div>}
      </>}
    </section>}
  </div></main>;
}
