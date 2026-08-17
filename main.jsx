import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const modules = [
  { id: "aptitude", icon: "◈", title: "Aptitude", desc: "Quant, reasoning and verbal practice", topics: 24 },
  { id: "dsa", icon: "⌘", title: "DSA", desc: "Placement-focused problem solving", topics: 18 },
  { id: "coding", icon: "</>", title: "Coding", desc: "TCS, Infosys, Cognizant-style problems", topics: 80 },
  { id: "cs", icon: "▣", title: "CS Fundamentals", desc: "DBMS, OS, OOP, CN and SQL", topics: 12 },
  { id: "interview", icon: "◎", title: "Interview", desc: "Technical and HR preparation", topics: 150 },
  { id: "resume", icon: "▤", title: "Resume", desc: "ATS-friendly resume and projects", topics: 10 }
];

const questions = [
  { topic:"Percentages", q:"A number is increased by 20% and then decreased by 20%. What is the net change?", options:["0%","4% decrease","4% increase","2% decrease"], answer:1 },
  { topic:"Arrays", q:"Which technique is commonly used to find a pair with a target sum in a sorted array?", options:["DFS","Two pointers","BFS","Recursion"], answer:1 },
  { topic:"SQL", q:"Which SQL clause is used to filter groups after GROUP BY?", options:["WHERE","ORDER BY","HAVING","LIMIT"], answer:2 },
  { topic:"OOP", q:"Which OOP concept allows the same interface to represent different underlying forms?", options:["Encapsulation","Inheritance","Polymorphism","Abstraction"], answer:2 },
  { topic:"Reasoning", q:"If CAT is coded as DBU, how is DOG coded?", options:["EPH","EOH","DPH","FPH"], answer:0 }
];

const roadmap = [
  ["Week 1", "Percentages + Arrays", "Build your aptitude and DSA base"],
  ["Week 2", "Ratio + Strings + Hashing", "Start timed practice"],
  ["Week 3", "Averages + Two Pointers", "Solve company-style problems"],
  ["Week 4", "Profit/Loss + SQL", "Add CS fundamentals"],
  ["Week 5", "Time & Work + Linked List", "Start mock tests"],
  ["Week 6", "Reasoning + Stack/Queue", "Interview preparation"],
  ["Week 7", "Verbal + Binary Search", "Company-specific practice"],
  ["Week 8", "Full Revision", "Take placement mocks"]
];

function App() {
  const [page, setPage] = useState("home");
  const [dark, setDark] = useState(true);
  const [progress, setProgress] = useState(() => Number(localStorage.getItem("placeprep-progress") || 12));
  const [streak, setStreak] = useState(() => Number(localStorage.getItem("placeprep-streak") || 3));
  const [search, setSearch] = useState("");
  const [quizIndex, setQuizIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(() => JSON.parse(localStorage.getItem("placeprep-completed") || "[]"));

  const saveProgress = (next) => {
    const value = Math.min(100, Math.max(0, next));
    setProgress(value);
    localStorage.setItem("placeprep-progress", value);
  };

  const completeTopic = (id) => {
    if (completed.includes(id)) return;
    const next = [...completed, id];
    setCompleted(next);
    localStorage.setItem("placeprep-completed", JSON.stringify(next));
    saveProgress(progress + 3);
  };

  const filteredModules = useMemo(() =>
    modules.filter(m => (m.title + " " + m.desc).toLowerCase().includes(search.toLowerCase())),
    [search]
  );

  const answerQuiz = (index) => {
    if (selected !== null) return;
    setSelected(index);
    if (index === questions[quizIndex].answer) setScore(s => s + 1);
  };

  const nextQuestion = () => {
    setSelected(null);
    setQuizIndex(i => (i + 1) % questions.length);
  };

  const toggleTheme = () => setDark(d => !d);

  return (
    <div className={dark ? "app dark" : "app light"}>
      <header className="topbar">
        <button className="brand" onClick={() => setPage("home")}>
          <span className="brandMark">P</span>
          <span>Place<span className="accent">Prep</span></span>
        </button>

        <nav>
          {["home","roadmap","practice","companies","interview"].map(item =>
            <button key={item} className={page === item ? "nav active" : "nav"} onClick={() => setPage(item)}>
              {item[0].toUpperCase() + item.slice(1)}
            </button>
          )}
        </nav>

        <div className="topActions">
          <button className="iconBtn" onClick={toggleTheme} title="Toggle theme">{dark ? "☼" : "☾"}</button>
          <button className="profileBtn" onClick={() => setPage("dashboard")}>Dashboard</button>
        </div>
      </header>

      <main>
        {page === "home" && (
          <>
            <section className="hero">
              <div className="heroCopy">
                <div className="pill">FREE • PLACEMENT PREPARATION</div>
                <h1>Prepare smart.<br/><span>Get placement-ready.</span></h1>
                <p>A focused preparation platform for aptitude, DSA, coding, CS fundamentals and interviews — built for fresher placements.</p>
                <div className="heroBtns">
                  <button className="primary" onClick={() => setPage("practice")}>Start practicing →</button>
                  <button className="secondary" onClick={() => setPage("roadmap")}>View roadmap</button>
                </div>
                <div className="trust">
                  <span>✓ Topic-wise practice</span>
                  <span>✓ Progress tracking</span>
                  <span>✓ Company-focused</span>
                </div>
              </div>
              <div className="heroCard">
                <div className="miniTop"><span>Your preparation</span><b>{progress}%</b></div>
                <div className="progress"><div style={{width: `${progress}%`}} /></div>
                <div className="statGrid">
                  <div><strong>42</strong><small>Problems solved</small></div>
                  <div><strong>{streak}</strong><small>Day streak</small></div>
                  <div><strong>68%</strong><small>Accuracy</small></div>
                  <div><strong>8</strong><small>Topics started</small></div>
                </div>
                <button className="fullBtn" onClick={() => setPage("dashboard")}>Open dashboard</button>
              </div>
            </section>

            <section className="section">
              <div className="sectionHead">
                <div><span className="eyebrow">LEARN BY TRACK</span><h2>Everything you need for placements</h2></div>
                <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search a track..." />
              </div>
              <div className="moduleGrid">
                {filteredModules.map(m =>
                  <button className="moduleCard" key={m.id} onClick={() => setPage(m.id === "resume" ? "resume" : "practice")}>
                    <span className="moduleIcon">{m.icon}</span>
                    <h3>{m.title}</h3><p>{m.desc}</p>
                    <small>{m.topics}+ topics <span>→</span></small>
                  </button>
                )}
              </div>
            </section>

            <section className="section">
              <div className="sectionHead">
                <div><span className="eyebrow">TODAY'S PLAN</span><h2>Don't study everything at once</h2></div>
              </div>
              <div className="today">
                {[
                  ["01","Aptitude","20 percentage questions","25 min"],
                  ["02","DSA","2 array problems","35 min"],
                  ["03","SQL","10 query practice","25 min"],
                  ["04","Interview","5 OOP questions","15 min"]
                ].map(([n,a,b,t]) =>
                  <div className="todayRow" key={n}>
                    <span className="num">{n}</span><div><b>{a}</b><p>{b}</p></div><span className="time">{t}</span>
                    <button onClick={() => completeTopic(n)}>✓</button>
                  </div>
                )}
              </div>
            </section>
          </>
        )}

        {page === "roadmap" && (
          <section className="pageSection">
            <div className="pageTitle"><span className="eyebrow">8-WEEK PLAN</span><h1>Placement Roadmap</h1><p>A realistic sequence instead of randomly jumping between topics.</p></div>
            <div className="roadmap">
              {roadmap.map(([week, title, desc], i) =>
                <div className="roadItem" key={week}>
                  <div className="roadDot">{i+1}</div>
                  <div><span>{week}</span><h3>{title}</h3><p>{desc}</p></div>
                  <button onClick={() => {completeTopic(week); setPage("practice")}}>Start →</button>
                </div>
              )}
            </div>
          </section>
        )}

        {page === "practice" && (
          <section className="pageSection">
            <div className="pageTitle"><span className="eyebrow">DAILY PRACTICE</span><h1>Placement Quiz</h1><p>Short questions first. Accuracy before speed.</p></div>
            <div className="quizCard">
              <div className="quizMeta"><span>{questions[quizIndex].topic}</span><b>Score: {score}/{quizIndex + (selected !== null ? 1 : 0)}</b></div>
              <h2>{questions[quizIndex].q}</h2>
              <div className="options">
                {questions[quizIndex].options.map((o, i) => {
                  const correct = i === questions[quizIndex].answer;
                  let cls = "";
                  if (selected !== null && correct) cls = "correct";
                  else if (selected === i) cls = "wrong";
                  return <button className={cls} key={o} onClick={() => answerQuiz(i)}>{String.fromCharCode(65+i)}. {o}</button>
                })}
              </div>
              {selected !== null && <div className="quizBottom"><span>{selected === questions[quizIndex].answer ? "Correct ✓" : "Incorrect — review this concept."}</span><button className="primary" onClick={nextQuestion}>Next question</button></div>}
            </div>
            <div className="practiceGrid">
              {["Percentages","Ratio & Proportion","Arrays","Strings","SQL","OOP","Reasoning","Verbal"].map((x,i) =>
                <button key={x} onClick={() => completeTopic("topic-"+i)}><b>{x}</b><span>{i < 3 ? "Beginner" : "Practice"} →</span></button>
              )}
            </div>
          </section>
        )}

        {page === "companies" && (
          <section className="pageSection">
            <div className="pageTitle"><span className="eyebrow">COMPANY PREP</span><h1>Prepare for the pattern, not the logo.</h1><p>Focus on recurring aptitude, coding and interview patterns.</p></div>
            <div className="companyGrid">
              {[
                ["TCS NQT","Quant • Reasoning • Coding • Verbal","High"],
                ["Infosys","Aptitude • Pseudocode • Coding • Interview","High"],
                ["Cognizant","Aptitude • SQL • Coding • Communication","High"],
                ["Mphasis","Aptitude • Logical • Coding • Technical","Medium"],
                ["Wipro","Aptitude • Coding • Communication","Medium"],
                ["Service-based roles","Core CS • SQL • DSA basics • HR","High"]
              ].map(([name,focus,level]) =>
                <div className="companyCard" key={name}><div className="companyLogo">{name[0]}</div><h3>{name}</h3><p>{focus}</p><span className="tag">{level} priority</span><button onClick={() => setPage("practice")}>Practice pattern →</button></div>
              )}
            </div>
          </section>
        )}

        {page === "interview" && (
          <section className="pageSection">
            <div className="pageTitle"><span className="eyebrow">INTERVIEW ROOM</span><h1>Turn preparation into answers.</h1><p>Practice explaining what you know instead of memorizing definitions.</p></div>
            <div className="interviewGrid">
              {[
                ["Tell me about yourself","Keep it to 60–90 seconds: education → skills → projects → role fit."],
                ["Explain your project","Problem → architecture → your contribution → challenge → result."],
                ["Why should we hire you?","Give evidence: relevant skills, consistency and examples—not generic enthusiasm."],
                ["What is polymorphism?","Explain compile-time/runtime forms and give a simple example."],
                ["Difference between WHERE and HAVING?","WHERE filters rows before grouping; HAVING filters grouped results."],
                ["What is a process vs thread?","A process has its own address space; threads share the process resources."]
              ].map(([q,a]) => <div className="interviewCard" key={q}><span>Q</span><h3>{q}</h3><p>{a}</p><button onClick={() => completeTopic(q)}>Mark practiced ✓</button></div>)}
            </div>
          </section>
        )}

        {page === "dashboard" && (
          <section className="pageSection">
            <div className="pageTitle"><span className="eyebrow">YOUR DASHBOARD</span><h1>Keep the numbers honest.</h1><p>Progress is useful only when it reflects actual practice.</p></div>
            <div className="dashGrid">
              <div className="bigStat"><span>Overall progress</span><strong>{progress}%</strong><div className="progress"><div style={{width:`${progress}%`}}/></div><button onClick={() => saveProgress(progress + 5)}>+ Complete study session</button></div>
              <div className="bigStat"><span>Streak</span><strong>{streak} days</strong><p>Don't chase a streak. Chase consistency.</p><button onClick={() => {const s=streak+1;setStreak(s);localStorage.setItem("placeprep-streak",s)}}>Log today's study</button></div>
              <div className="bigStat"><span>Quiz score</span><strong>{score}/{questions.length}</strong><p>Current session performance.</p><button onClick={() => setPage("practice")}>Continue quiz</button></div>
            </div>
            <div className="dashboardNote"><b>Next priority:</b> finish Arrays + Percentages before moving to advanced DSA. Depth beats collecting topic names.</div>
          </section>
        )}

        {page === "resume" && (
          <section className="pageSection">
            <div className="pageTitle"><span className="eyebrow">RESUME LAB</span><h1>Make your resume prove something.</h1><p>Use measurable project bullets and skills you can actually defend in an interview.</p></div>
            <div className="resumeChecklist">
              {[
                "One-page ATS-friendly format",
                "3–4 strong technical projects",
                "Every project has measurable impact",
                "GitHub links work",
                "Skills match your projects",
                "No fake certifications or inflated claims",
                "DSA / SQL / CS fundamentals are interview-ready"
              ].map((x,i) => <button key={x} onClick={() => completeTopic("resume-"+i)}><span>{completed.includes("resume-"+i) ? "✓" : "○"}</span>{x}</button>)}
            </div>
          </section>
        )}
      </main>

      <footer><span>PlacePrep</span><span>Built for consistent placement preparation.</span><span>Free & original learning platform</span></footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
