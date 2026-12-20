import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiRequest } from "../services/api";

function Icon({ name, size = 20, className = "" }) {
  const paths = {
    plus: <path d="M12 5v14M5 12h14" />,
    arrow: <path d="M5 12h14m-6-6 6 6-6 6" />,
    pencil: <><path d="m16 5 3 3M4 20l4.5-1 10.8-10.8a2.1 2.1 0 0 0-3-3L5.5 16z" /></>,
    trash: <><path d="M3 6h18M8 6V4h8v2m3 0-1 14H6L5 6M10 10v6m4-6v6" /></>,
    close: <path d="M18 6 6 18M6 6l12 12" />,
    users: <><circle cx="9" cy="8" r="3" /><path d="M3 20v-2a6 6 0 0 1 12 0v2M17 5a3 3 0 0 1 0 6m2 9v-2a6 6 0 0 0-3-5.2" /></>,
    spark: <><path d="m12 2 1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8zM19 17l.7 1.3L21 19l-1.3.7L19 21l-.7-1.3L17 19l1.3-.7z" /></>,
  };
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>{paths[name]}</svg>;
}

export default function Dashboard() {
  const navigate = useNavigate();
  const [children, setChildren] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [modal, setModal] = useState(null); // null | "add" | "edit" | "delete"
  const [activeChild, setActiveChild] = useState(null);
  const [firstName, setFirstName] = useState("");
  const [age, setAge] = useState("");
  const [formError, setFormError] = useState("");
  const [saving, setSaving] = useState(false);
  const [learningProgress, setLearningProgress] = useState({});

  useEffect(() => {
    let mounted = true;
    async function loadChildren() {
      try {
        const result = await apiRequest("/children");
        if (mounted) setChildren(Array.isArray(result.data) ? result.data : []);
      } catch (err) {
        if (mounted) setError(err.message);
      } finally {
        if (mounted) setLoading(false);
      }
    }
    loadChildren();
    return () => { mounted = false; };
  }, []);

  useEffect(() => {
    if (loading || error || children.length === 0) return;
    let active = true;
    const subjects = ["mathematics", "coding", "brain-games"];
    async function loadProgress() {
      const updates = {};
      await Promise.all(children.map(async (child) => {
        const values = await Promise.all(subjects.map(async (slug) => {
          try {
            const response = await apiRequest(`/subjects/${slug}/lessons?childId=${encodeURIComponent(child.id)}`);
            if (!response.success || !Array.isArray(response.data?.topics)) throw new Error("Progress unavailable");
            const lessons = response.data.topics.flatMap(topic => topic.lessons || []);
            const completed = lessons.filter(lesson => lesson.status === "COMPLETED").length;
            return { slug, total: lessons.length, completed, percent: lessons.length ? Math.round(completed / lessons.length * 100) : 0 };
          } catch {
            return { slug, error: true };
          }
        }));
        updates[child.id] = Object.fromEntries(values.map(value => [value.slug, value]));
      }));
      if (active) setLearningProgress(updates);
    }
    loadProgress();
    return () => { active = false; };
  }, [children, loading, error]);

  useEffect(() => {
    if (!modal) return;
    const onKeyDown = (event) => {
      if (event.key === "Escape" && !saving) closeModal();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [modal, saving]);

  function closeModal() {
    if (saving) return;
    setModal(null);
    setActiveChild(null);
    setFormError("");
  }

  function openAdd() {
    setActiveChild(null);
    setFirstName("");
    setAge("");
    setFormError("");
    setModal("add");
  }

  function openEdit(child) {
    setActiveChild(child);
    setFirstName(child.firstName ?? "");
    setAge(child.age == null ? "" : String(child.age));
    setFormError("");
    setModal("edit");
  }

  function openDelete(child) {
    setActiveChild(child);
    setFormError("");
    setModal("delete");
  }

  async function handleSave(event) {
    event.preventDefault();
    if (saving) return;
    setFormError("");
    const name = firstName.trim();
    const parsedAge = age === "" ? undefined : Number(age);
    if (!name) return setFormError("Please enter the child's first name.");
    if (name.length > 50) return setFormError("First name must be 50 characters or fewer.");
    if (parsedAge !== undefined && (!Number.isInteger(parsedAge) || parsedAge < 3 || parsedAge > 17)) {
      return setFormError("Age must be between 3 and 17.");
    }
    setSaving(true);
    try {
      const payload = { firstName: name, ...(parsedAge !== undefined ? { age: parsedAge } : {}) };
      if (modal === "add") {
        const result = await apiRequest("/children", { method: "POST", body: JSON.stringify(payload) });
        setChildren((prev) => [...prev, result.data]);
      } else if (modal === "edit" && activeChild) {
        const result = await apiRequest(`/children/${activeChild.id}`, { method: "PATCH", body: JSON.stringify(payload) });
        setChildren((prev) => prev.map((child) => child.id === activeChild.id ? result.data : child));
      }
      setModal(null);
      setActiveChild(null);
    } catch (err) {
      setFormError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!activeChild || saving) return;
    setFormError("");
    setSaving(true);
    try {
      await apiRequest(`/children/${activeChild.id}`, { method: "DELETE" });
      setChildren((prev) => prev.filter((child) => child.id !== activeChild.id));
      setModal(null);
      setActiveChild(null);
    } catch (err) {
      setFormError(err.message);
    } finally {
      setSaving(false);
    }
  }

  function startLearning(child) {
    navigate("/learning", { state: { childId: child.id, childName: child.firstName } });
  }

  return (
    <main className="gk-dashboard">
      <style>{`
        .gk-dashboard{font-family:Inter,ui-sans-serif,system-ui,-apple-system,Segoe UI,sans-serif;background:#f7f8fd;color:#1d2850;min-height:100vh;padding:34px 20px 65px}
        .gk-dashboard *{box-sizing:border-box}
        .gk-wrap{max-width:1120px;margin:auto}
        .gk-top{display:flex;justify-content:space-between;align-items:center;gap:16px;margin-bottom:23px}
        .gk-eyebrow{color:#7361c9;font-size:12px;letter-spacing:1.7px;font-weight:800;text-transform:uppercase}
        .gk-top h1{font-size:30px;line-height:1.2;margin:5px 0 0;font-weight:800;letter-spacing:-.7px}
        .gk-preview{font-size:12px;background:#f0ebff;color:#6552b4;border-radius:999px;padding:8px 13px;font-weight:700}
        .gk-hero{background:linear-gradient(115deg,#5e65ce,#8c78d9);border-radius:25px;min-height:228px;padding:38px 42px;color:white;display:flex;align-items:center;justify-content:space-between;gap:25px;overflow:hidden;box-shadow:0 14px 32px #4e4caa22}
        .gk-hero h2{font-size:32px;line-height:1.17;letter-spacing:-.7px;max-width:470px;margin:0 0 12px;font-weight:800}
        .gk-hero p{max-width:460px;line-height:1.65;margin:0;color:#f0eeff;font-size:15px}
        .gk-hero-art{font-size:95px;line-height:1;filter:drop-shadow(0 12px 8px #2c286744);white-space:nowrap}
        .gk-section-head{display:flex;align-items:center;justify-content:space-between;gap:16px;margin:34px 0 18px}
        .gk-section-head h2{font-size:24px;margin:0;font-weight:800;letter-spacing:-.4px}
        .gk-section-head p{margin:6px 0 0;color:#7c829a;font-size:14px}
        .gk-add{border:0;border-radius:11px;background:#6556ca;color:white;font-weight:750;padding:12px 19px;font-size:14px;cursor:default;white-space:nowrap;flex-shrink:0}
        .gk-cards{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px}
        .gk-card{background:white;border:1px solid #e9eaf4;border-radius:22px;padding:26px;box-shadow:0 7px 24px #3537680b}
        .gk-card-top{display:flex;align-items:center;gap:17px}
        .gk-avatar{width:76px;height:76px;border-radius:21px;display:grid;place-items:center;font-size:35px;font-weight:850;color:#6657b8;flex:none}
        .gk-name{font-size:22px;font-weight:800;margin:0 0 5px}
        .gk-age{color:#7c829a;font-size:14px;margin:0}
        .gk-subject{background:#f6f4ff;color:#6c61a7;border-radius:10px;padding:12px 14px;font-size:13px;margin:20px 0;font-weight:650}
        .gk-progress{display:grid;gap:16px;margin:0 0 20px;padding:2px 0 0}
        .gk-progress-row{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:8px;font-size:13px;font-weight:750;color:#28345b}
        .gk-progress-row span:last-child{color:#6556ca;font-variant-numeric:tabular-nums}
        .gk-progress-track{height:9px;width:100%;background:#ebeaf5;border-radius:999px;overflow:hidden}
        .gk-progress-fill{height:100%;border-radius:999px;transition:width .3s ease}
        .gk-progress-fill.mathematics{background:#6b5bd2}
        .gk-progress-fill.coding{background:#3797d3}
        .gk-progress-fill.brain-games{background:#e39b46}
        .gk-progress-note{margin-top:6px;font-size:12px;line-height:1.4;color:#7c829a}
        .gk-start{display:block;width:100%;border:0;border-radius:11px;background:#6658cb;color:white;font-size:15px;font-weight:750;padding:14px;cursor:default}
        .gk-actions{display:flex;justify-content:center;gap:22px;margin-top:17px}
        .gk-actions button{border:0;background:transparent;color:#777f98;font-size:13px;font-weight:700;cursor:default}
        .gk-features{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px;margin-top:28px}
        .gk-feature{display:flex;align-items:center;gap:16px;padding:22px;border-radius:20px;border:1px solid #e8eafa}
        .gk-feature.code{background:#eaf5ff}.gk-feature.books{background:#fff5e7}.gk-feature.progress{background:#e9faf3}
        .gk-feature-icon{display:grid;place-items:center;width:58px;height:58px;border-radius:17px;background:#ffffffa8;font-size:30px;flex-shrink:0}
        .gk-feature h3{font-size:17px;font-weight:800;margin:0 0 5px;color:#17244e}
        .gk-feature p{font-size:13px;color:#58627d;margin:0;line-height:1.5}
        .gk-note{margin:25px 0 0;text-align:center;color:#969bb0;font-size:12px}
        @media(max-width:700px){.gk-dashboard{padding:24px 14px 40px}.gk-top h1{font-size:24px}.gk-hero{padding:29px 24px;min-height:190px}.gk-hero h2{font-size:26px}.gk-hero-art{display:none}.gk-cards{grid-template-columns:1fr}.gk-features{grid-template-columns:1fr}.gk-section-head h2{font-size:21px}.gk-card{padding:21px}.gk-section-head{gap:10px}.gk-add{padding:11px 12px;font-size:13px}}
        .gk-status{padding:28px 0;text-align:center;color:#64748b}
        .gk-error{color:#b91c1c;font-size:14px;margin:12px 0}
        .gk-empty{padding:26px;text-align:center;background:#fff;border-radius:18px}
        .gk-empty p{color:#64748b}
        .gk-add,.gk-start,.gk-actions button{cursor:pointer}
        .gk-add:hover,.gk-start:hover{background:#5143b8}
        .gk-add:disabled,.gk-start:disabled{opacity:.6;cursor:not-allowed}
        .gk-actions button:hover{text-decoration:underline}
        .gk-overlay{position:fixed;inset:0;z-index:1000;background:rgba(14,20,39,.56);display:flex;align-items:center;justify-content:center;padding:20px}.gk-modal{width:100%;max-width:450px;background:white;border-radius:22px;padding:28px;box-shadow:0 30px 90px rgba(0,0,0,.2);max-height:90vh;overflow:auto}.gk-modal-head{display:flex;align-items:flex-start;justify-content:space-between;gap:16px}.gk-modal-title{font-size:22px;font-weight:800;margin:0}.gk-modal-desc{color:#64748b;font-size:14px;line-height:1.6;margin:9px 0 0}.gk-form{margin-top:24px;display:grid;gap:18px}.gk-label{display:block;font-size:14px;font-weight:700;margin-bottom:8px}.gk-input{width:100%;box-sizing:border-box;border:1px solid #d7deea;border-radius:11px;padding:12px 14px;font:inherit;font-size:15px;outline:none}.gk-input:focus{border-color:#6559e9;box-shadow:0 0 0 3px #eae8ff}.gk-modal-actions{display:flex;justify-content:flex-end;gap:10px;margin-top:24px}.gk-secondary{border:1px solid #d7deea;background:white;color:#334155;border-radius:11px;padding:12px 18px;font-weight:700;cursor:pointer}.gk-danger{border:0;background:#d72e41;color:white;border-radius:11px;padding:12px 18px;font-weight:700;cursor:pointer}.gk-error{color:#c62036;font-size:14px;margin:12px 0 0}.gk-primary:focus-visible,.gk-icon-btn:focus-visible,.gk-secondary:focus-visible,.gk-danger:focus-visible{outline:3px solid #a5a0f4;outline-offset:3px}
        .gk-modal *{box-sizing:border-box}
      `}</style>
      <div className="gk-wrap">
        <header className="gk-top">
          <div><div className="gk-eyebrow">GleamingKids · Parent Space</div><h1>Parent Dashboard</h1></div>
          
        </header>
        <section className="gk-hero">
          <div><h2>Every bright future starts with a little curiosity.</h2><p>Welcome to your family's learning space. Explore, create, and grow together—one joyful lesson at a time.</p></div>
          <div className="gk-hero-art" aria-hidden="true">📚✨</div>
        </section>
        <div className="gk-section-head">
          <div><h2>My Children</h2><p>Choose a learner to begin their journey.</p></div>
          <button className="gk-add" type="button" onClick={openAdd}>＋ Add Child</button>
        </div>
        {loading ? (
          <p className="gk-status" role="status">Loading children's profiles...</p>
        ) : error ? (
          <p className="gk-error" role="alert">{error}</p>
        ) : children.length === 0 ? (
          <div className="gk-empty"><h3>No child profiles yet</h3><p>Add a child to begin learning.</p><button className="gk-add" type="button" onClick={openAdd}>＋ Add Child</button></div>
        ) : (
          <section className="gk-cards" aria-label="Child profiles">
            {children.map((child, index) => (
              <article className="gk-card" key={child.id}>
                <div className="gk-card-top">
                  <div className="gk-avatar" style={{background: index % 2 === 0 ? "#e5d9ff" : "#d5eafb"}} aria-hidden="true">{(child.firstName || "?").trim().charAt(0).toUpperCase()}</div>
                  <div><h3 className="gk-name">{child.firstName}</h3><p className="gk-age">{child.age == null ? "Age not specified" : `Age ${child.age}`}</p></div>
                </div>
                <div className="gk-subject">✦ Coding · Mathematics · Brain Games</div>
                <div className="gk-progress" aria-label={`${child.firstName}'s learning progress`}>
                  {[["mathematics", "Mathematics"], ["coding", "Coding"], ["brain-games", "Brain Games"]].map(([slug, label]) => {
                    const progress = learningProgress[child.id]?.[slug];
                    return <div key={slug}>
                      <div className="gk-progress-row"><span>{label}</span><span>{!progress ? "Loading…" : progress.error ? "Unavailable" : progress.total === 0 ? "No lessons yet" : `${progress.percent}%`}</span></div>
                      <div className="gk-progress-track" role="progressbar" aria-label={`${label} progress for ${child.firstName}`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress && !progress.error ? progress.percent : undefined}>
                        <div className={`gk-progress-fill ${slug}`} style={{ width: `${progress && !progress.error ? progress.percent : 0}%` }} />
                      </div>
                      {progress && !progress.error && progress.total > 0 && <div className="gk-progress-note">{progress.completed} of {progress.total} lessons completed</div>}
                    </div>;
                  })}
                </div>
                <button className="gk-start" type="button" onClick={() => startLearning(child)}>Start Learning →</button>
                <div className="gk-actions">
                  <button type="button" onClick={() => openEdit(child)}>✎ Edit Profile</button>
                  <button type="button" onClick={() => openDelete(child)}>♲ Delete Profile</button>
                </div>
              </article>
            ))}
          </section>
        )}
        <section className="gk-features" aria-label="Learning highlights">
          <article className="gk-feature code"><span className="gk-feature-icon" aria-hidden="true">💻</span><div><h3>Learn to Code</h3><p>Fun, step-by-step coding lessons.</p></div></article>
          <article className="gk-feature books"><span className="gk-feature-icon" aria-hidden="true">📖</span><div><h3>Explore Books</h3><p>Reading, puzzles, and activities.</p></div></article>
          <article className="gk-feature progress"><span className="gk-feature-icon" aria-hidden="true">📊</span><div><h3>Track Progress</h3><p>See their learning growth.</p></div></article>
        </section>

      </div>
      {modal && (
        <div className="gk-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) closeModal(); }}>
          <div className="gk-modal" role="dialog" aria-modal="true" aria-labelledby="gk-modal-title">
            <div className="gk-modal-head">
              <div>
                <h2 className="gk-modal-title" id="gk-modal-title">{modal === "add" ? "Add a child" : modal === "edit" ? "Edit profile" : "Delete child profile?"}</h2>
                <p className="gk-modal-desc">{modal === "add" ? "Create a learning profile for your child." : modal === "edit" ? "Update your child's information." : `Are you sure you want to delete ${activeChild?.firstName}'s profile? This cannot be undone.`}</p>
              </div>
              <button type="button" className="gk-icon-btn" onClick={closeModal} disabled={saving} aria-label="Close dialog"><Icon name="close"/></button>
            </div>
            {modal === "delete" ? (
              <div>
                {formError && <p className="gk-error" role="alert">{formError}</p>}
                <div className="gk-modal-actions">
                  <button type="button" className="gk-secondary" onClick={closeModal} disabled={saving}>Cancel</button>
                  <button type="button" className="gk-danger" onClick={handleDelete} disabled={saving}>{saving ? "Deleting..." : "Yes, delete"}</button>
                </div>
              </div>
            ) : (
              <form className="gk-form" onSubmit={handleSave}>
                <div><label className="gk-label" htmlFor="gk-name">First name</label><input id="gk-name" className="gk-input" type="text" maxLength={50} required autoFocus value={firstName} onChange={(event) => setFirstName(event.target.value)} placeholder="Enter first name"/></div>
                <div><label className="gk-label" htmlFor="gk-age">Age (optional)</label><input id="gk-age" className="gk-input" type="number" min="3" max="17" value={age} onChange={(event) => setAge(event.target.value)} placeholder="Age 3–17"/></div>
                {formError && <p className="gk-error" role="alert">{formError}</p>}
                <div className="gk-modal-actions">
                  <button type="button" className="gk-secondary" onClick={closeModal} disabled={saving}>Cancel</button>
                  <button type="submit" className="gk-primary" disabled={saving}>{saving ? "Saving..." : modal === "add" ? "Add child" : "Save changes"}</button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
