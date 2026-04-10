"use client";
import { useState, useEffect, useRef } from "react";

const QUESTIONS = [
  {
    id: "gender",
    question: "Koji je tvoj pol?",
    icon: "👤",
    options: [
      { label: "Muški", value: "male", emoji: "🙋‍♂️" },
      { label: "Ženski", value: "female", emoji: "🙋‍♀️" },
    ],
  },
  {
    id: "age",
    question: "Koliko imaš godina?",
    icon: "🎂",
    options: [
      { label: "16–24", value: "young", emoji: "⚡" },
      { label: "25–34", value: "mid", emoji: "🔥" },
      { label: "35–44", value: "mature", emoji: "💪" },
      { label: "45+", value: "senior", emoji: "🏆" },
    ],
  },
  {
    id: "experience",
    question: "Da li trenutno treniraš?",
    icon: "🏋️",
    options: [
      { label: "Da, redovno", value: "regular", emoji: "✅" },
      { label: "Povremeno", value: "sometimes", emoji: "〰️" },
      { label: "Ne, ali sam ranije", value: "before", emoji: "⏸️" },
      { label: "Nikada nisam", value: "never", emoji: "🆕" },
    ],
  },
  {
    id: "pastTraining",
    question: "Koliko dugo si ranije trenirao/la?",
    icon: "📅",
    options: [
      { label: "Nikada", value: "none", emoji: "🌱" },
      { label: "Manje od 6 meseci", value: "short", emoji: "🌿" },
      { label: "6–24 meseca", value: "medium", emoji: "🌳" },
      { label: "Više od 2 godine", value: "long", emoji: "🏔️" },
    ],
  },
  {
    id: "goal",
    question: "Šta je tvoj primarni cilj?",
    icon: "🎯",
    options: [
      { label: "Mršavljenje", value: "weightloss", emoji: "🔥" },
      { label: "Snaga & mišići", value: "strength", emoji: "💪" },
      { label: "Kondicija", value: "conditioning", emoji: "❤️‍🔥" },
      { label: "Zdravlje & pokretljivost", value: "health", emoji: "🧘" },
    ],
  },
  {
    id: "health",
    question: "Imaš li zdravstvenih problema?",
    icon: "🩺",
    options: [
      { label: "Nemam", value: "none", emoji: "✅" },
      { label: "Problemi s leđima", value: "back", emoji: "🔙" },
      { label: "Problemi s zglobovima", value: "joints", emoji: "🦵" },
      { label: "Drugo / više stvari", value: "other", emoji: "⚠️" },
    ],
  },
  {
    id: "social",
    question: "Kako najradije treniraš?",
    icon: "👥",
    options: [
      { label: "Sam/a, fokusirano", value: "alone", emoji: "🧘" },
      { label: "U maloj grupi", value: "small_group", emoji: "👯" },
      { label: "Velika grupa, energija!", value: "big_group", emoji: "🎉" },
      { label: "Svejedno mi je", value: "any", emoji: "🤷" },
    ],
  },
  {
    id: "intensity",
    question: "Kakav intenzitet preferiraš?",
    icon: "📊",
    options: [
      { label: "Lagano & umjereno", value: "low", emoji: "🌊" },
      { label: "Srednji intenzitet", value: "medium", emoji: "⚡" },
      { label: "Visok intenzitet!", value: "high", emoji: "🔥" },
      { label: "Maksimalno hardcore", value: "extreme", emoji: "💀" },
    ],
  },
];

const PROGRAMS = {
  crossfit: {
    name: "CrossFit",
    tagline: "Postani mašina.",
    description:
      "Visokointenzivni funkcionalni trening koji kombinuje dizanje tegova, gimnastiku i kardio. Svaki dan je drugačiji, a zajednica te gura naprijed.",
    features: [
      "Grupni treninzi svaki dan",
      "Raznovrsni WOD-ovi",
      "Takmičarski duh",
      "Funkcionalna snaga",
    ],
    color: "#FF4136",
    gradient: "linear-gradient(135deg, #FF4136 0%, #FF851B 100%)",
    icon: "🏋️‍♂️",
  },
  personal: {
    name: "Personalni Trening",
    tagline: "Tvoj plan. Tvoj tempo.",
    description:
      "Individualan pristup prilagođen tebi — tvojim ciljevima, zdravlju i rasporedu. Trener posvećen samo tebi.",
    features: [
      "1-na-1 sa trenerom",
      "Prilagođen program",
      "Fleksibilan raspored",
      "Fokus na tvoje ciljeve",
    ],
    color: "#0074D9",
    gradient: "linear-gradient(135deg, #0074D9 0%, #7FDBFF 100%)",
    icon: "🎯",
  },
  womens_group: {
    name: "Ženska Grupa",
    tagline: "Zajedno smo jače.",
    description:
      "Treninzi dizajnirani za žene — u motivišućoj atmosferi sa podrškom trenerica i ekipe koja postaje porodica.",
    features: [
      "Ženski kolektiv",
      "Prilagođen intenzitet",
      "Podrška & motivacija",
      "Toniranje & snaga",
    ],
    color: "#B10DC9",
    gradient: "linear-gradient(135deg, #B10DC9 0%, #F012BE 100%)",
    icon: "👯‍♀️",
  },
};

function getRecommendation(answers) {
  let scores = { crossfit: 0, personal: 0, womens_group: 0 };

  // Gender
  if (answers.gender === "female") {
    scores.womens_group += 3;
  } else {
    scores.crossfit += 1;
    scores.personal += 1;
  }

  // Age
  if (answers.age === "young") {
    scores.crossfit += 2;
  } else if (answers.age === "mid") {
    scores.crossfit += 1;
    scores.personal += 1;
  } else if (answers.age === "mature") {
    scores.personal += 2;
    scores.womens_group += 1;
  } else {
    scores.personal += 3;
  }

  // Experience
  if (answers.experience === "regular") {
    scores.crossfit += 2;
  } else if (answers.experience === "sometimes") {
    scores.crossfit += 1;
    scores.womens_group += 1;
  } else if (answers.experience === "before") {
    scores.personal += 1;
    scores.womens_group += 1;
  } else {
    scores.personal += 2;
    scores.womens_group += 2;
  }

  // Past training
  if (answers.pastTraining === "long") {
    scores.crossfit += 2;
  } else if (answers.pastTraining === "medium") {
    scores.crossfit += 1;
  } else if (answers.pastTraining === "none") {
    scores.personal += 2;
    scores.womens_group += 1;
  }

  // Goal
  if (answers.goal === "weightloss") {
    scores.crossfit += 1;
    scores.womens_group += 2;
  } else if (answers.goal === "strength") {
    scores.crossfit += 2;
    scores.personal += 1;
  } else if (answers.goal === "conditioning") {
    scores.crossfit += 3;
  } else {
    scores.personal += 2;
    scores.womens_group += 1;
  }

  // Health
  if (answers.health === "none") {
    scores.crossfit += 1;
  } else {
    scores.personal += 3;
    scores.womens_group += 1;
    scores.crossfit -= 1;
  }

  // Social
  if (answers.social === "alone") {
    scores.personal += 3;
  } else if (answers.social === "small_group") {
    scores.womens_group += 2;
    scores.personal += 1;
  } else if (answers.social === "big_group") {
    scores.crossfit += 3;
    scores.womens_group += 1;
  }

  // Intensity
  if (answers.intensity === "low") {
    scores.womens_group += 2;
    scores.personal += 1;
  } else if (answers.intensity === "medium") {
    scores.womens_group += 1;
    scores.personal += 1;
  } else if (answers.intensity === "high") {
    scores.crossfit += 2;
  } else {
    scores.crossfit += 3;
  }

  const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  const total = Object.values(scores).reduce((a, b) => a + b, 0);

  return {
    primary: sorted[0][0],
    scores: sorted.map(([key, val]) => ({
      key,
      ...PROGRAMS[key],
      score: val,
      percent: Math.round((val / total) * 100),
    })),
  };
}

// Floating orbs background
function Orbs() {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        overflow: "hidden",
        zIndex: 0,
        pointerEvents: "none",
      }}
    >
      {[
        { color: "#FF4136", size: 400, x: "10%", y: "20%", delay: 0 },
        { color: "#B10DC9", size: 350, x: "70%", y: "10%", delay: 2 },
        { color: "#0074D9", size: 300, x: "50%", y: "70%", delay: 4 },
        { color: "#FF851B", size: 250, x: "85%", y: "60%", delay: 1 },
        { color: "#F012BE", size: 200, x: "20%", y: "80%", delay: 3 },
      ].map((orb, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            width: orb.size,
            height: orb.size,
            borderRadius: "50%",
            background: orb.color,
            left: orb.x,
            top: orb.y,
            opacity: 0.15,
            filter: "blur(80px)",
            animation: `orbFloat 12s ease-in-out ${orb.delay}s infinite alternate`,
          }}
        />
      ))}
    </div>
  );
}

function GlassCard({ children, style, onClick, className }) {
  return (
    <div
      onClick={onClick}
      className={className}
      style={{
        background: "rgba(255,255,255,0.07)",
        backdropFilter: "blur(24px)",
        WebkitBackdropFilter: "blur(24px)",
        borderRadius: 24,
        border: "1px solid rgba(255,255,255,0.12)",
        boxShadow:
          "0 8px 32px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.1)",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function ProgressBar({ current, total }) {
  const pct = ((current + 1) / total) * 100;
  return (
    <div
      style={{
        width: "100%",
        maxWidth: 480,
        height: 6,
        borderRadius: 3,
        background: "rgba(255,255,255,0.08)",
        overflow: "hidden",
        margin: "0 auto 12px",
      }}
    >
      <div
        style={{
          height: "100%",
          width: `${pct}%`,
          borderRadius: 3,
          background: "linear-gradient(90deg, #FF4136, #F012BE, #0074D9)",
          transition: "width 0.5s cubic-bezier(.4,0,.2,1)",
        }}
      />
    </div>
  );
}

export default function FitnessQuiz() {
  const [screen, setScreen] = useState("landing");
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [fadeClass, setFadeClass] = useState("fade-in");
  const [selectedOption, setSelectedOption] = useState(null);
  const [formData, setFormData] = useState({ name: "", email: "", phone: "" });
  const sendResultsEmail = async (finalAnswers, recommendation) => {
    let answersText = QUESTIONS.map(q => {
      let selectedLabel = q.options.find(opt => opt.value === finalAnswers[q.id])?.label || "";
      return `• ${q.question}: ${selectedLabel}`;
    }).join("\n");

    const emailBody = `
=========================================
🔥 NOVI UPIT ZA TRENING 🔥
=========================================

🧑 Ime: ${formData.name}
📧 Email: ${formData.email}
📞 Telefon: ${formData.phone}

🏆 PREPORUČENI PROGRAM: ${PROGRAMS[recommendation.primary].name}

-----------------------------------------
📊 Odgovori klijenta:
-----------------------------------------
${answersText}

=========================================
📝 Molimo Vas da kontaktirate klijenta.
`;

    try {
      await fetch("https://formsubmit.co/ajax/friendsfitvr@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          _subject: `🔥 Novi Fitnes Upit - ${formData.name}`,
          _template: "box",
          Poruka: emailBody
        })
      });
    } catch (error) {
      console.error(error);
    }
  };

  const handleStartQuiz = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone) {
      return;
    }
    transition(() => setScreen("quiz"));
  };

  const transition = (callback) => {
    setFadeClass("fade-out");
    setTimeout(() => {
      callback();
      setFadeClass("fade-in");
    }, 350);
  };

  const handleAnswer = (questionId, value) => {
    setSelectedOption(value);
    const newAnswers = { ...answers, [questionId]: value };
    setAnswers(newAnswers);

    setTimeout(() => {
      if (currentQ < QUESTIONS.length - 1) {
        transition(() => {
          setCurrentQ(currentQ + 1);
          setSelectedOption(null);
        });
      } else {
        transition(() => {
          const rec = getRecommendation(newAnswers);
          setResult(rec);
          setScreen("result");
          sendResultsEmail(newAnswers, rec);
        });
      }
    }, 400);
  };

  const restart = () => {
    transition(() => {
      setScreen("landing");
      setCurrentQ(0);
      setAnswers({});
      setResult(null);
      setSelectedOption(null);
      setFormData({ name: "", email: "", phone: "" });
    });
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0a0a0f",
        color: "#fff",
        fontFamily: "'Outfit', 'Segoe UI', sans-serif",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <link
        href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=Space+Grotesk:wght@700&display=swap"
        rel="stylesheet"
      />
      <style>{`
        @keyframes orbFloat {
          0% { transform: translate(0, 0) scale(1); }
          100% { transform: translate(40px, -50px) scale(1.15); }
        }
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(24px) scale(0.97); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes fade-out {
          from { opacity: 1; transform: translateY(0) scale(1); }
          to { opacity: 0; transform: translateY(-16px) scale(0.97); }
        }
        .fade-in { animation: fade-in 0.45s cubic-bezier(.4,0,.2,1) forwards; }
        .fade-out { animation: fade-out 0.3s cubic-bezier(.4,0,.2,1) forwards; }

        @keyframes pulseGlow {
          0%, 100% { box-shadow: 0 0 20px rgba(255,65,54,0.3), 0 8px 32px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.1); }
          50% { box-shadow: 0 0 40px rgba(240,18,190,0.4), 0 8px 32px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.1); }
        }
        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        @keyframes barGrow {
          from { width: 0%; }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes resultPop {
          0% { opacity: 0; transform: scale(0.8) translateY(40px); }
          60% { transform: scale(1.03) translateY(-4px); }
          100% { opacity: 1; transform: scale(1) translateY(0); }
        }

        .option-btn {
          cursor: pointer;
          transition: all 0.25s cubic-bezier(.4,0,.2,1);
          position: relative;
          overflow: hidden;
        }
        .option-btn:hover {
          transform: translateY(-3px) scale(1.02);
          background: rgba(255,255,255,0.13) !important;
          border-color: rgba(255,255,255,0.25) !important;
        }
        .option-btn:active {
          transform: scale(0.97);
        }
        .option-btn.selected {
          background: rgba(255,255,255,0.18) !important;
          border-color: rgba(255,255,255,0.35) !important;
          transform: scale(0.97);
        }

        .cta-btn {
          cursor: pointer;
          transition: all 0.3s cubic-bezier(.4,0,.2,1);
          position: relative;
          overflow: hidden;
        }
        .cta-btn:hover {
          transform: translateY(-2px) scale(1.04);
          box-shadow: 0 12px 40px rgba(255,65,54,0.4);
        }
        .cta-btn:active { transform: scale(0.96); }

        .feature-tag {
          animation: slideUp 0.5s cubic-bezier(.4,0,.2,1) forwards;
          opacity: 0;
        }

        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.15); border-radius: 3px; }
        ::placeholder { color: rgba(255,255,255,0.4); }
      `}</style>

      <Orbs />

      <div
        style={{
          position: "relative",
          zIndex: 1,
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "24px 16px",
        }}
      >
        {/* LANDING */}
        {screen === "landing" && (
          <div
            className={fadeClass}
            style={{
              textAlign: "center",
              maxWidth: 520,
              width: "100%",
            }}
          >
            <div
              style={{
                marginBottom: 16,
                display: "flex",
                justifyContent: "center",
              }}
            >
              <img 
                src="/logo.png" 
                alt="Logo" 
                style={{
                  height: "220px",
                  objectFit: "contain",
                  filter: "drop-shadow(0 0 20px rgba(255,255,255,0.2))"
                }}
              />
            </div>
            <h1
              style={{
                fontSize: "clamp(28px, 7vw, 48px)",
                fontWeight: 800,
                lineHeight: 1.1,
                marginBottom: 12,
                background:
                  "linear-gradient(135deg, #fff 0%, #FF4136 40%, #F012BE 70%, #0074D9 100%)",
                backgroundSize: "200% auto",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                animation: "shimmer 4s linear infinite",
              }}
            >
              Pronađi svoj
              <br />
              idealan program
            </h1>
            <p
              style={{
                fontSize: 16,
                color: "rgba(255,255,255,0.55)",
                lineHeight: 1.6,
                marginBottom: 36,
                fontWeight: 300,
                maxWidth: 380,
                marginLeft: "auto",
                marginRight: "auto",
              }}
            >
              Odgovori na par brzih pitanja i saznaj koji
              fitness program je savršen baš za tebe.
            </p>

            <GlassCard
              style={{
                padding: "14px 20px",
                display: "inline-flex",
                gap: 24,
                marginBottom: 36,
              }}
            >
              {[
                { emoji: "🏋️‍♂️", label: "CrossFit" },
                { emoji: "🎯", label: "Personalni" },
                { emoji: "👯‍♀️", label: "Ženska grupa" },
              ].map((p, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    fontSize: 13,
                    color: "rgba(255,255,255,0.65)",
                    fontWeight: 400,
                  }}
                >
                  <span style={{ fontSize: 18 }}>{p.emoji}</span>
                  {p.label}
                </div>
              ))}
            </GlassCard>

            <GlassCard style={{ padding: "24px", marginBottom: 20, textAlign: "left" }}>
              <form onSubmit={handleStartQuiz} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                <input required placeholder="Tvoje Ime" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} style={{ padding: "14px", borderRadius: "12px", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", color: "#fff", fontSize: "16px", outline: "none", fontFamily: "inherit" }} />
                <input required type="email" placeholder="Email adresa" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} style={{ padding: "14px", borderRadius: "12px", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", color: "#fff", fontSize: "16px", outline: "none", fontFamily: "inherit" }} />
                <input required type="tel" placeholder="Broj telefona" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} style={{ padding: "14px", borderRadius: "12px", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", color: "#fff", fontSize: "16px", outline: "none", fontFamily: "inherit" }} />
                <button type="submit" className="cta-btn" style={{ padding: "16px", borderRadius: "12px", background: "linear-gradient(135deg, #FF4136 0%, #F012BE 100%)", border: "none", color: "#fff", fontSize: "16px", fontWeight: "600", fontFamily: "inherit", marginTop: "8px", cursor: "pointer" }}>
                  Započni →
                </button>
              </form>
            </GlassCard>

            <p
              style={{
                marginTop: 20,
                fontSize: 13,
                color: "rgba(255,255,255,0.3)",
              }}
            >
              ⏱ Traje manje od 1 minuta
            </p>
          </div>
        )}

        {/* QUIZ */}
        {screen === "quiz" && (
          <div
            className={fadeClass}
            style={{ width: "100%", maxWidth: 520 }}
          >
            <ProgressBar current={currentQ} total={QUESTIONS.length} />

            <div
              style={{
                textAlign: "center",
                marginBottom: 8,
                fontSize: 13,
                color: "rgba(255,255,255,0.35)",
                fontWeight: 500,
                letterSpacing: "0.08em",
              }}
            >
              {currentQ + 1} / {QUESTIONS.length}
            </div>

            <GlassCard
              style={{
                padding: "36px 28px 28px",
                animation: "pulseGlow 4s ease-in-out infinite",
              }}
            >
              <div style={{ textAlign: "center", marginBottom: 24 }}>
                <span
                  style={{
                    fontSize: 44,
                    display: "block",
                    marginBottom: 16,
                    filter:
                      "drop-shadow(0 4px 12px rgba(0,0,0,0.3))",
                  }}
                >
                  {QUESTIONS[currentQ].icon}
                </span>
                <h2
                  style={{
                    fontSize: "clamp(19px, 5vw, 24px)",
                    fontWeight: 700,
                    lineHeight: 1.3,
                    color: "#fff",
                  }}
                >
                  {QUESTIONS[currentQ].question}
                </h2>
              </div>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                }}
              >
                {QUESTIONS[currentQ].options.map((opt) => (
                  <div
                    key={opt.value}
                    className={`option-btn ${selectedOption === opt.value ? "selected" : ""}`}
                    onClick={() =>
                      !selectedOption &&
                      handleAnswer(
                        QUESTIONS[currentQ].id,
                        opt.value
                      )
                    }
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 14,
                      padding: "16px 20px",
                      borderRadius: 16,
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid rgba(255,255,255,0.08)",
                      fontSize: 15,
                      fontWeight: 500,
                      color: "rgba(255,255,255,0.85)",
                      fontFamily: "inherit",
                    }}
                  >
                    <span
                      style={{
                        fontSize: 22,
                        width: 36,
                        height: 36,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        borderRadius: 10,
                        background: "rgba(255,255,255,0.06)",
                        flexShrink: 0,
                      }}
                    >
                      {opt.emoji}
                    </span>
                    {opt.label}
                  </div>
                ))}
              </div>
            </GlassCard>

            {currentQ > 0 && (
              <div
                style={{
                  textAlign: "center",
                  marginTop: 16,
                }}
              >
                <span
                  onClick={() =>
                    !selectedOption &&
                    transition(() => {
                      setCurrentQ(currentQ - 1);
                      setSelectedOption(null);
                    })
                  }
                  style={{
                    fontSize: 13,
                    color: "rgba(255,255,255,0.3)",
                    cursor: "pointer",
                    fontWeight: 400,
                  }}
                >
                  ← Nazad
                </span>
              </div>
            )}
          </div>
        )}

        {/* RESULT */}
        {screen === "result" && result && (
          <div
            className={fadeClass}
            style={{ width: "100%", maxWidth: 520 }}
          >
            <div
              style={{
                textAlign: "center",
                marginBottom: 8,
                fontSize: 13,
                color: "rgba(255,255,255,0.35)",
                fontWeight: 500,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
              }}
            >
              Tvoj rezultat
            </div>

            {/* Primary recommendation */}
            <GlassCard
              style={{
                padding: "36px 28px",
                marginBottom: 16,
                textAlign: "center",
                animation:
                  "resultPop 0.6s cubic-bezier(.4,0,.2,1) forwards",
                position: "relative",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: PROGRAMS[result.primary].gradient,
                  opacity: 0.08,
                }}
              />
              <div style={{ position: "relative", zIndex: 1 }}>
                <span style={{ fontSize: 56, display: "block", marginBottom: 12 }}>
                  {PROGRAMS[result.primary].icon}
                </span>
                <div
                  style={{
                    display: "inline-block",
                    padding: "4px 14px",
                    borderRadius: 20,
                    background: PROGRAMS[result.primary].gradient,
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    marginBottom: 14,
                  }}
                >
                  Preporučeno za tebe
                </div>
                <h2
                  style={{
                    fontSize: "clamp(28px, 7vw, 40px)",
                    fontWeight: 800,
                    marginBottom: 6,
                    background: PROGRAMS[result.primary].gradient,
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  {PROGRAMS[result.primary].name}
                </h2>
                <p
                  style={{
                    fontSize: 16,
                    fontWeight: 500,
                    color: "rgba(255,255,255,0.7)",
                    marginBottom: 16,
                    fontStyle: "italic",
                  }}
                >
                  {PROGRAMS[result.primary].tagline}
                </p>
                <p
                  style={{
                    fontSize: 14,
                    color: "rgba(255,255,255,0.5)",
                    lineHeight: 1.6,
                    maxWidth: 380,
                    margin: "0 auto 24px",
                    fontWeight: 300,
                  }}
                >
                  {PROGRAMS[result.primary].description}
                </p>
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 8,
                    justifyContent: "center",
                  }}
                >
                  {PROGRAMS[result.primary].features.map(
                    (f, i) => (
                      <span
                        key={i}
                        className="feature-tag"
                        style={{
                          padding: "7px 14px",
                          borderRadius: 10,
                          background: "rgba(255,255,255,0.07)",
                          border: "1px solid rgba(255,255,255,0.1)",
                          fontSize: 12,
                          fontWeight: 500,
                          color: "rgba(255,255,255,0.7)",
                          animationDelay: `${i * 0.1}s`,
                        }}
                      >
                        {f}
                      </span>
                    )
                  )}
                </div>
              </div>
            </GlassCard>

            {/* Score breakdown */}
            <GlassCard style={{ padding: "24px 24px 20px", marginBottom: 16 }}>
              <h3
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  color: "rgba(255,255,255,0.4)",
                  marginBottom: 16,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                }}
              >
                Kompatibilnost
              </h3>
              {result.scores.map((s, i) => (
                <div
                  key={s.key}
                  style={{
                    marginBottom: i < result.scores.length - 1 ? 14 : 0,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: 6,
                    }}
                  >
                    <span
                      style={{
                        fontSize: 14,
                        fontWeight: 600,
                        color:
                          i === 0
                            ? "#fff"
                            : "rgba(255,255,255,0.55)",
                      }}
                    >
                      {s.icon} {s.name}
                    </span>
                    <span
                      style={{
                        fontSize: 14,
                        fontWeight: 700,
                        color:
                          i === 0
                            ? s.color
                            : "rgba(255,255,255,0.4)",
                      }}
                    >
                      {s.percent}%
                    </span>
                  </div>
                  <div
                    style={{
                      height: 8,
                      borderRadius: 4,
                      background: "rgba(255,255,255,0.06)",
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        height: "100%",
                        width: `${s.percent}%`,
                        borderRadius: 4,
                        background:
                          i === 0
                            ? s.gradient
                            : "rgba(255,255,255,0.15)",
                        animation: "barGrow 0.8s cubic-bezier(.4,0,.2,1) forwards",
                        animationDelay: `${i * 0.15 + 0.3}s`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </GlassCard>

            {/* form removed */}
            {/* CTA */}
            <div style={{ textAlign: "center" }}>
              <div
                className="cta-btn"
                onClick={restart}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "16px 36px",
                  borderRadius: 60,
                  background: "rgba(255,255,255,0.08)",
                  backdropFilter: "blur(16px)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  color: "#fff",
                  fontSize: 14,
                  fontWeight: 600,
                  fontFamily: "inherit",
                  cursor: "pointer",
                }}
              >
                ↻ Ponovi
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
