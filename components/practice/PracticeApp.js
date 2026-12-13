"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  APP_LANGUAGES,
  PHRASE_TABS,
  buildExercises,
  courses,
  findLesson,
  phrasesById,
  pickReviewPhrases,
  plainVariant,
  summarizeSession,
} from "../../lib/phrases";
import { APP_VERSION } from "../../lib/version";
import { downloadLanguageOffline } from "../../lib/offline";
import { ExerciseCard } from "./exercises.mjs";
import { PlayControl } from "./PlayControl.mjs";
import Tarsi from "./Tarsi";
import {
  addMinutes,
  emptyProfile,
  exportProgress,
  gradePhrase,
  importProgress,
  isDue,
  loadProgress,
  localDate,
  markLanguageActive,
  savePhraseProgress,
  saveProfile,
  updateLanguage,
} from "../../lib/progress";

const FEEDBACK_MAIL = `mailto:hello@talkaph.com?subject=${encodeURIComponent(`talkaPH beta ${APP_VERSION} feedback`)}`;

function formatMin(value) {
  const rounded = Math.round(Number(value || 0) * 10) / 10;
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1);
}

function viewFromHash(hash) {
  const path = (hash || "").replace(/^#/, "") || "/";
  if (path.startsWith("/lesson/")) {
    return { name: "lesson", lessonId: decodeURIComponent(path.slice("/lesson/".length)) };
  }
  if (path === "/review") return { name: "review" };
  if (path === "/phrasebook") return { name: "phrasebook" };
  if (path === "/more") return { name: "more" };
  return { name: "map" };
}

export default function PracticeApp() {
  const [view, setView] = useState({ name: "map" });
  const [profile, setProfile] = useState(null);
  const [phraseProgress, setPhraseProgress] = useState({});
  const [ready, setReady] = useState(false);
  const [today, setToday] = useState("");
  const [download, setDownload] = useState({ state: "idle", pct: 0, error: "" });
  const [session, setSession] = useState(null);
  const profileRef = useRef(null);
  const progressRef = useRef({});
  const activeProfile = profile || emptyProfile();

  useEffect(() => {
    let cancel = false;
    loadProgress().then(({ profile: stored, phrases }) => {
      if (cancel) return;
      profileRef.current = stored;
      progressRef.current = phrases;
      setProfile(stored);
      setPhraseProgress(phrases);
      setToday(localDate());
      setReady(true);
    });
    return () => {
      cancel = true;
    };
  }, []);

  useEffect(() => {
    function apply() {
      setView(viewFromHash(window.location.hash));
    }
    apply();
    window.addEventListener("hashchange", apply);
    return () => window.removeEventListener("hashchange", apply);
  }, []);

  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;
    let hadController = Boolean(navigator.serviceWorker.controller);
    const onChange = () => {
      if (!hadController) {
        hadController = true;
        return;
      }
      window.location.reload();
    };
    navigator.serviceWorker.addEventListener("controllerchange", onChange);
    navigator.serviceWorker.register("/sw.js", { scope: "/", updateViaCache: "none" }).catch(() => {});
    return () => navigator.serviceWorker.removeEventListener("controllerchange", onChange);
  }, []);

  function commitProfile(updater) {
    const next = updater(profileRef.current || emptyProfile());
    profileRef.current = next;
    setProfile(next);
    saveProfile(next);
    return next;
  }

  function commitGrades(grades) {
    const day = localDate();
    let cursor = progressRef.current;
    for (const grade of grades) {
      cursor = {
        ...cursor,
        [grade.id]: gradePhrase(cursor[grade.id], grade.id, grade.correct, day),
      };
    }
    progressRef.current = cursor;
    setPhraseProgress(cursor);
    savePhraseProgress(cursor);
  }

  function go(hash) {
    const next = hash.startsWith("#") ? hash : `#${hash}`;
    if (window.location.hash === next) setView(viewFromHash(next));
    else window.location.hash = next;
  }

  const lang = activeProfile.activeLang || "tagalog";
  const course = courses[lang];
  const langProfile = activeProfile.languages[lang];

  function openLesson(lesson) {
    if (!ready) return;
    const unlocked = isLessonUnlocked(lesson, langProfile.completedLessons, course.lessons);
    if (!unlocked) return;
    go(`/lesson/${lesson.id}`);
  }

  function leaveSession(elapsedMin = 0) {
    if (elapsedMin > 0) commitProfile((prev) => addMinutes(prev, localDate(), elapsedMin));
    go("/");
  }

  function finishSession(kind, title, lessonId, events, elapsedMin) {
    const summary = summarizeSession(events, kind === "lesson" ? 20 : 10);
    const day = localDate();
    const practiceLang = kind === "lesson" ? findLesson(lessonId)?.lesson.lang || lang : lang;
    commitProfile((prev) => {
      let next = addMinutes(prev, day, elapsedMin);
      next = markLanguageActive(next, practiceLang, day);
      next = updateLanguage(next, practiceLang, (current) => ({
        ...current,
        xp: current.xp + summary.xp,
        completedLessons:
          kind === "lesson" && lessonId && !current.completedLessons.includes(lessonId)
            ? [...current.completedLessons, lessonId]
            : current.completedLessons,
      }));
      return next;
    });
    setSession({ ...summary, elapsedMin, title, kind });
    setView({ name: "complete" });
  }

  const due = useMemo(() => {
    if (!today) return [];
    return course.phrases.filter((phrase) => isDue(phraseProgress[phrase.id], today));
  }, [course, phraseProgress, today]);

  const showNav = view.name !== "lesson" && view.name !== "review";
  const minutes = today ? activeProfile.minutesByDate[today] || 0 : 0;

  return (
    <div style={shell} className="practice-app" data-ready={ready ? "true" : "false"}>
      <style>{css}</style>
      <div style={column}>
        {view.name === "map" && (
          <CourseMap
            profile={activeProfile}
            langProfile={langProfile}
            course={course}
            minutes={minutes}
            dueCount={due.length}
            download={download}
            onGoal={(minutesGoal) => commitProfile((prev) => ({ ...prev, dailyGoalMin: minutesGoal }))}
            onOpenLesson={openLesson}
            onDownload={() => startDownload(lang, course, setDownload, commitProfile)}
            onSelectLanguage={(id) => commitProfile((prev) => ({ ...prev, activeLang: id }))}
            onNavigate={go}
          />
        )}
        {view.name === "lesson" && (
          <RunnerGate
            lessonId={view.lessonId}
            profile={activeProfile}
            ready={ready}
            onExit={leaveSession}
            onFinish={(events, elapsedMin, lesson) =>
              finishSession("lesson", lesson.unitTitle, lesson.id, events, elapsedMin)
            }
            onGrade={commitGrades}
          />
        )}
        {view.name === "review" && (
          <ReviewGate
            due={due}
            ready={ready}
            today={today || localDate()}
            course={course}
            onExit={leaveSession}
            onFinish={(events, elapsedMin) => finishSession("review", "Review", null, events, elapsedMin)}
            onGrade={commitGrades}
          />
        )}
        {view.name === "phrasebook" && (
          <Phrasebook
            course={course}
            favourites={langProfile.favourites}
            onToggle={(id) =>
              commitProfile((prev) => ({
                ...prev,
                languages: {
                  ...prev.languages,
                  [lang]: {
                    ...prev.languages[lang],
                    favourites: prev.languages[lang].favourites.includes(id)
                      ? prev.languages[lang].favourites.filter((item) => item !== id)
                      : [...prev.languages[lang].favourites, id],
                  },
                },
              }))
            }
          />
        )}
        {view.name === "more" && (
          <MoreScreen
            profile={activeProfile}
            langProfile={langProfile}
            course={course}
            minutes={minutes}
            onGoal={(minutesGoal) => commitProfile((prev) => ({ ...prev, dailyGoalMin: minutesGoal }))}
            onImported={(next) => {
              profileRef.current = next.profile;
              progressRef.current = next.phrases;
              setProfile(next.profile);
              setPhraseProgress(next.phrases);
              setToday(localDate());
            }}
          />
        )}
        {view.name === "complete" && session && (
          <CompleteScreen
            result={session}
            profile={activeProfile}
            langProfile={langProfile}
            minutes={minutes}
            onMap={() => go("/")}
            onReview={() => go("/review")}
            dueCount={due.length}
          />
        )}
        {showNav && <BottomNav view={view.name} dueCount={due.length} onNavigate={go} />}
      </div>
    </div>
  );
}

function isLessonUnlocked(lesson, completed, lessons) {
  if (lesson.index === 0) return true;
  const previous = lessons[lesson.index - 1];
  return completed.includes(previous.id);
}

async function startDownload(lang, course, setDownload, commitProfile) {
  setDownload({ state: "working", pct: 0, error: "" });
  try {
    await downloadLanguageOffline(lang, course.phrases, (pct) => {
      setDownload({ state: "working", pct, error: "" });
    });
    commitProfile((prev) =>
      updateLanguage(prev, lang, (current) => ({ ...current, offlineReady: true })),
    );
    setDownload({ state: "done", pct: 1, error: "" });
  } catch (error) {
    setDownload({
      state: "error",
      pct: 0,
      error: error instanceof Error ? error.message : "Download failed",
    });
  }
}

function CourseMap({ profile, langProfile, course, minutes, dueCount, download, onGoal, onOpenLesson, onDownload, onSelectLanguage, onNavigate }) {
  const goal = profile.dailyGoalMin;
  const language = APP_LANGUAGES.find((item) => item.id === course.lang);
  const pct = Math.min(100, goal ? (minutes / goal) * 100 : 0);
  const current = course.lessons.find((lesson) => isLessonUnlocked(lesson, langProfile.completedLessons, course.lessons) && !langProfile.completedLessons.includes(lesson.id));

  return (
    <main data-screen="map" style={screen}>
      <header style={topBar}>
        <Link href="/" style={logo}>
          talka<span style={{ color: "#fbbf24" }}>PH</span>
        </Link>
      </header>
      <Tarsi message="Kumusta! Pick a language and tap Start." size={72} />
      <h1 style={h1}>Choose your language</h1>
      <div style={{ display: "grid", gap: 10 }} role="group" aria-label="Choose your language">
        {APP_LANGUAGES.map((item) => {
          const selected = item.id === course.lang;
          return (
            <button
              key={item.id}
              type="button"
              data-testid="language"
              data-lang={item.id}
              aria-pressed={selected}
              onClick={() => onSelectLanguage(item.id)}
              style={{ ...langCard, ...(selected ? langCardOn : null) }}
            >
              <span style={{ fontSize: "1.25rem", fontWeight: 800 }}>{item.name}</span>
              <span style={{ color: "#fbbf24", fontWeight: 800, fontSize: "1.05rem" }}>{item.greeting}</span>
            </button>
          );
        })}
      </div>
      {PHRASE_TABS.map(([tab, label]) => (
        <section key={tab} style={{ marginTop: 14 }}>
          <h2 style={sectionLabel}>{label}</h2>
          {course.units
            .filter((unit) => unit.tab === tab)
            .map((unit) => (
              <div key={unit.id} style={{ marginBottom: 8 }}>
                <h3 style={unitTitle}>
                  <span aria-hidden="true">{unit.icon}</span> {unit.title}
                </h3>
                <div style={path}>
                  {unit.lessons.map((lesson, index) => {
                    const unlocked = isLessonUnlocked(lesson, langProfile.completedLessons, course.lessons);
                    const done = langProfile.completedLessons.includes(lesson.id);
                    const isCurrent = current && current.id === lesson.id;
                    return (
                      <div key={lesson.id} style={{ display: "flex", flexDirection: "column", alignItems: "center", maxWidth: 220 }}>
                        {index > 0 && <div style={{ ...connector, background: unlocked ? "rgba(251,191,36,0.8)" : "rgba(255,255,255,0.12)" }} />}
                        {isCurrent && <span data-testid="start-here" style={startHere}>Start here</span>}
                        <button
                          type="button"
                          data-testid="lesson-node"
                          data-lesson-id={lesson.id}
                          data-unlocked={unlocked ? "true" : "false"}
                          disabled={!unlocked}
                          aria-label={unlocked ? undefined : "Finish the previous lesson to unlock"}
                          onClick={() => onOpenLesson(lesson)}
                          style={{
                            ...node,
                            ...(done ? nodeDone : null),
                            ...(isCurrent ? nodeCurrent : null),
                            ...(!unlocked ? nodeLocked : null),
                          }}
                        >
                          <span style={{ fontSize: "1.15rem", fontWeight: 800 }}>{done ? "✓" : unlocked ? lesson.part : <LockIcon />}</span>
                          <span style={{ fontSize: "0.72rem", fontWeight: 700, color: "inherit" }}>{lesson.phrases.length} phrases</span>
                        </button>
                        {!unlocked && <span style={lockHint}>Finish the previous lesson to unlock</span>}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
        </section>
      ))}
      <div data-testid="practice-tools" style={{ marginTop: 28, display: "grid", gap: 10 }}>
        <div style={{ display: "flex", gap: 8 }}>
          <Stat label="Day streak" value={`${langProfile.streak}`} icon="🔥" />
          <Stat label="Experience points" value={`${langProfile.xp}`} icon="✦" />
        </div>
        <div style={goalCard}>
          <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
            <span style={{ fontWeight: 800 }}>Daily goal</span>
            <span style={mutedText}>
              {formatMin(minutes)} / {goal} min
            </span>
          </div>
          <div style={track} aria-hidden="true">
            <div style={{ ...fill, width: `${pct}%` }} />
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            {[5, 10, 15].map((option) => (
              <button
                key={option}
                type="button"
                data-testid="daily-goal"
                data-goal={option}
                aria-pressed={goal === option}
                onClick={() => onGoal(option)}
                style={{ ...chip, ...(goal === option ? chipOn : null), flex: 1 }}
              >
                {option} min
              </button>
            ))}
          </div>
        </div>
        <button
          type="button"
          data-testid="download-offline"
          onClick={onDownload}
          disabled={download.state === "working"}
          style={secondaryBtn}
        >
          {download.state === "working"
            ? `Downloading… ${Math.round(download.pct * 100)}%`
            : `Download ${language.name} for offline`}
        </button>
        {langProfile.offlineReady && download.state !== "working" && (
          <p style={{ ...tiny, margin: 0 }}>{language.name} audio is saved on this device.</p>
        )}
        {download.error && <p style={{ ...errorText, margin: 0 }}>{download.error}</p>}
        <button type="button" onClick={() => onNavigate("/review")} style={{ ...reviewRow, marginTop: 0 }}>
          <span>
            <strong>Phrases to review</strong>
            <span style={{ ...tiny, display: "block" }}>
              {dueCount ? `${dueCount} due` : "Nothing to review yet"}
            </span>
          </span>
          <span style={pill}>{dueCount}</span>
        </button>
      </div>
      <p style={{ ...tiny, marginTop: 18 }}>
        {APP_VERSION}
        {" · "}
        <a href={FEEDBACK_MAIL} style={{ color: "#fbbf24" }}>
          Send feedback
        </a>
        {" · "}
        <button type="button" onClick={() => onNavigate("/more")} style={{ ...textBtn, fontSize: "0.75rem" }}>
          About this beta
        </button>
      </p>
    </main>
  );
}

function LockIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="5" y="11" width="14" height="10" rx="2" fill="currentColor" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

function Stat({ label, value, icon }) {
  return (
    <span aria-label={`${label} ${value}`} style={stat}>
      <span aria-hidden="true">{icon}</span> {value}
    </span>
  );
}

function RunnerGate({ lessonId, profile, ready, onExit, onFinish, onGrade }) {
  const found = findLesson(lessonId);
  const lesson = found?.lesson;
  const lessonCourse = found?.course;
  const exercises = useMemo(
    () => (lesson && lessonCourse ? buildExercises(lesson.phrases, lessonCourse.phrases, lesson.id) : []),
    [lesson, lessonCourse],
  );
  if (!lesson || !lessonCourse) {
    return (
      <main data-screen="lesson" style={screen}>
        <p>That lesson is not in this course.</p>
        <button type="button" style={primaryBtn} onClick={onExit}>
          Back to the course
        </button>
      </main>
    );
  }
  if (!ready) {
    return (
      <main data-screen="lesson" style={screen}>
        <p>Loading your progress…</p>
      </main>
    );
  }
  const unlocked = isLessonUnlocked(lesson, profile.languages[lesson.lang].completedLessons, lessonCourse.lessons);
  if (!unlocked) {
    return (
      <main data-screen="lesson" style={screen}>
        <p>Finish the previous lesson to unlock this one.</p>
        <button type="button" style={primaryBtn} onClick={onExit}>
          Back to the course
        </button>
      </main>
    );
  }
  return (
    <LessonRunner
      lang={lesson.lang}
      title={lesson.unitTitle}
      subtitle={`${APP_LANGUAGES.find((item) => item.id === lesson.lang).name} · ${lesson.parts > 1 ? `Lesson ${lesson.part} of ${lesson.parts}` : "Lesson 1"}`}
      exercises={exercises}
      onExit={onExit}
      onFinish={(events, elapsedMin) => onFinish(events, elapsedMin, lesson)}
      onGrade={onGrade}
    />
  );
}

function ReviewGate({ due, ready, today, course, onExit, onFinish, onGrade }) {
  if (!ready) {
    return (
      <main data-screen="review" style={screen}>
        <p>Loading your progress…</p>
      </main>
    );
  }
  return <ReviewSession due={due} today={today} course={course} onExit={onExit} onFinish={onFinish} onGrade={onGrade} />;
}

function ReviewSession({ due, today, course, onExit, onFinish, onGrade }) {
  const [pack] = useState(() => {
    const phrases = due.length ? pickReviewPhrases(due, today) : [];
    return {
      phrases,
      exercises: phrases.length
        ? buildExercises(phrases, course.phrases, `review:${course.lang}:${today}:${phrases.map((phrase) => phrase.id).join(",")}`)
        : [],
    };
  });
  if (pack.phrases.length === 0) {
    return (
      <main data-screen="review" style={screen}>
        <button type="button" onClick={onExit} style={textBtn}>
          ← Course
        </button>
        <h1 style={h1}>Review</h1>
        <p style={mutedText}>No phrases are due today. Phrases join the queue after a lesson.</p>
        <p style={mutedText}>Phrases to review come back after a day, then 2 days, 4 days, and a week. After that they are mastered.</p>
      </main>
    );
  }
  return (
    <LessonRunner
      title="Review"
      subtitle={`${pack.phrases.length} due phrases`}
      exercises={pack.exercises}
      onExit={onExit}
      onFinish={onFinish}
      onGrade={onGrade}
    />
  );
}

function LessonRunner({ lang, title, subtitle, exercises, onExit, onFinish, onGrade }) {
  const [index, setIndex] = useState(0);
  const eventsRef = useRef([]);
  const started = useRef(0);
  const exercise = exercises[index];

  useEffect(() => {
    started.current = Date.now();
  }, []);

  function elapsed() {
    if (!started.current) return 0;
    return Math.min(20, (Date.now() - started.current) / 60000);
  }

  function leave() {
    onExit(elapsed());
  }

  function handleResult(result) {
    onGrade(result.grades);
    const events = [...eventsRef.current, { type: result.type, correct: result.correct }];
    eventsRef.current = events;
    if (index + 1 >= exercises.length) onFinish(events, elapsed());
    else setIndex(index + 1);
  }

  if (!exercise) {
    return (
      <main data-screen="lesson" style={screen}>
        <p>This lesson has no exercises.</p>
        <button type="button" style={primaryBtn} onClick={leave}>
          Back
        </button>
      </main>
    );
  }

  return (
    <main data-screen="lesson" data-lang={lang} style={{ ...screen, paddingBottom: 24 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <button type="button" onClick={leave} style={iconBtn} aria-label="Back to course">
          ←
        </button>
        <div style={{ flex: 1 }}>
          <div style={tiny}>{subtitle}</div>
          <div style={{ fontWeight: 800 }}>{title}</div>
        </div>
        <div style={tiny}>
          {index + 1}/{exercises.length}
        </div>
      </div>
      <div style={{ ...track, margin: "12px 0 18px" }} aria-hidden="true">
        <div style={{ ...fill, width: `${(index / exercises.length) * 100}%` }} />
      </div>
      <ExerciseCard key={exercise.id} exercise={exercise} onResult={handleResult} />
    </main>
  );
}

function Phrasebook({ course, favourites, onToggle }) {
  const [query, setQuery] = useState("");
  const [onlyStars, setOnlyStars] = useState(false);
  const needle = query.trim().toLowerCase();
  const rows = course.phrases.filter((phrase) => {
    if (onlyStars && !favourites.includes(phrase.id)) return false;
    if (!needle) return true;
    return phrase.text.toLowerCase().includes(needle) || phrase.english.toLowerCase().includes(needle);
  });

  return (
    <main data-screen="phrasebook" style={screen}>
      <Tarsi size={48} />
      <h1 style={h1}>Phrasebook</h1>
      <p style={{ ...mutedText, marginTop: 0 }}>
        {course.phrases.length} {APP_LANGUAGES.find((item) => item.id === course.lang).name} phrases
      </p>
      <input
        data-testid="phrasebook-search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search phrases in English or this language"
        aria-label="Search phrases"
        style={searchInput}
      />
      <button type="button" aria-pressed={onlyStars} onClick={() => setOnlyStars((value) => !value)} style={{ ...chip, ...(onlyStars ? chipOn : null), margin: "10px 0 14px" }}>
        Favourites
      </button>
      {rows.length === 0 && <p style={mutedText}>No phrases found.</p>}
      <ul style={listReset}>
        {rows.map((phrase) => {
          const starred = favourites.includes(phrase.id);
          return (
            <li key={phrase.id} style={phraseRow}>
              <PlayControl phrase={phrase} size={48} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div lang="tl" style={{ fontWeight: 800 }}>
                  {phrase.text}
                </div>
                <div style={tiny}>{phrase.english}</div>
                <div style={tiny}>
                  {phrase.unitTitle}
                  {plainVariant(phrase.variant) ? ` · ${plainVariant(phrase.variant)}` : ""}
                </div>
              </div>
              <button
                type="button"
                aria-pressed={starred}
                aria-label={starred ? "Remove from favourites" : "Add to favourites"}
                onClick={() => onToggle(phrase.id)}
                style={{ ...iconBtn, color: starred ? "#fbbf24" : "#cbd5e1" }}
              >
                {starred ? "★" : "☆"}
              </button>
            </li>
          );
        })}
      </ul>
    </main>
  );
}

function MoreScreen({ profile, langProfile, course, minutes, onGoal, onImported }) {
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const fileRef = useRef(null);

  async function onExport() {
    const data = await exportProgress();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "talkaph-progress.json";
    link.click();
    URL.revokeObjectURL(url);
    setError("");
    setMessage("Progress file downloaded.");
  }

  async function onFile(event) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    try {
      const data = JSON.parse(await file.text());
      const next = await importProgress(data);
      onImported(next);
      setError("");
      setMessage("Progress restored on this device.");
    } catch (err) {
      setMessage("");
      setError(err instanceof Error ? err.message : "Could not import that file.");
    }
  }

  return (
    <main data-screen="more" style={screen}>
      <h1 style={h1}>About this beta</h1>
      <p style={kicker}>{APP_VERSION}</p>
      <p style={mutedText}>
        This is an early practice app for Tagalog, Cebuano, and Ilonggo. Every phrase and recording is already on the talkaPH site. Nothing here is generated speech. Progress, XP, streaks, and review stay on this device, separately for each language. There is no account.
      </p>
      <p style={mutedText}>
        On iPhone, open this page in Safari, tap Share, then Add to Home Screen. The icon opens talkaPH full screen.
      </p>
      <p>
        <a href={FEEDBACK_MAIL} style={{ color: "#fbbf24", fontWeight: 800 }}>
          Send feedback
        </a>
      </p>
      <h2 style={{ ...h2, marginTop: 8 }}>Your progress</h2>
      <p style={mutedText}>
        {formatMin(minutes)} / {profile.dailyGoalMin} min today · {langProfile.xp} XP · {langProfile.streak} day streak in {APP_LANGUAGES.find((item) => item.id === course.lang).name}
      </p>
      <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        {[5, 10, 15].map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={profile.dailyGoalMin === option}
            onClick={() => onGoal(option)}
            style={{ ...chip, ...(profile.dailyGoalMin === option ? chipOn : null), flex: 1 }}
          >
            {option} min
          </button>
        ))}
      </div>
      <div style={{ display: "grid", gap: 10 }}>
        <button type="button" data-testid="export-progress" style={secondaryBtn} onClick={onExport}>
          Export progress
        </button>
        <button type="button" data-testid="import-progress" style={secondaryBtn} onClick={() => fileRef.current?.click()}>
          Import progress
        </button>
        <input ref={fileRef} type="file" accept="application/json,.json" hidden onChange={onFile} />
      </div>
      {message && <p style={{ color: "#86efac" }}>{message}</p>}
      {error && <p style={errorText}>{error}</p>}
      <p style={mutedText}>Phrases to review come back after a day, then 2 days, 4 days, and a week. After that they are mastered. Each language keeps its own list.</p>
      <p>
        <Link href={`/learn/${course.lang}`} style={{ color: "#fbbf24" }}>
          Open the {APP_LANGUAGES.find((item) => item.id === course.lang).name} phrase list
        </Link>
      </p>
    </main>
  );
}

function CompleteScreen({ result, profile, langProfile, minutes, onMap, onReview, dueCount }) {
  const goal = profile.dailyGoalMin;
  return (
    <main data-screen="complete" style={{ ...screen, textAlign: "center" }}>
      <div style={{ display: "flex", justifyContent: "center" }}>
        <Tarsi message="Galing! Great job." />
      </div>
      <h1 style={h1}>{result.kind === "review" ? "Review complete" : "Lesson complete"}</h1>
      <p style={mutedText}>{result.title}</p>
      <div style={completeGrid}>
        <div style={goalCard}>
          <div style={tiny}>XP</div>
          <div style={bigStat}>+{result.xp}</div>
        </div>
        <div style={goalCard}>
          <div style={tiny}>Correct</div>
          <div style={bigStat}>
            {result.correct}/{result.total}
          </div>
        </div>
        <div style={goalCard}>
          <div style={tiny}>Streak</div>
          <div style={bigStat}>{langProfile.streak}</div>
        </div>
        <div style={goalCard}>
          <div style={tiny}>Today</div>
          <div style={bigStat}>
            {formatMin(minutes)}/{goal}
          </div>
        </div>
      </div>
      <button type="button" style={{ ...primaryBtn, marginTop: 8 }} onClick={onMap}>
        Back to the course
      </button>
      <button type="button" style={{ ...secondaryBtn, marginTop: 10 }} onClick={onReview}>
        Review{dueCount ? ` (${dueCount} due)` : ""}
      </button>
    </main>
  );
}

function BottomNav({ view, dueCount, onNavigate }) {
  const items = [
    ["/", "map", "Learn"],
    ["/review", "review", dueCount ? `Review ${dueCount}` : "Review"],
    ["/phrasebook", "phrasebook", "Phrasebook"],
    ["/more", "more", "More"],
  ];
  return (
    <nav style={nav} aria-label="Practice">
      {items.map(([hash, name, label]) => (
        <button key={name} type="button" onClick={() => onNavigate(hash)} aria-current={view === name ? "page" : undefined} style={{ ...navBtn, ...(view === name ? navOn : null) }}>
          {label}
        </button>
      ))}
    </nav>
  );
}

const shell = {
  minHeight: "100vh",
  background: "linear-gradient(135deg, #0f172a 0%, #1e3a5f 50%, #0f4c3a 100%)",
  color: "#e2e8f0",
  fontFamily: "'Segoe UI', system-ui, sans-serif",
  display: "flex",
  justifyContent: "center",
};
const column = { width: "100%", maxWidth: 480, minHeight: "100vh", position: "relative" };
const screen = { padding: "16px 16px 200px" };
const topBar = { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 };
const logo = { color: "#fff", textDecoration: "none", fontWeight: 800, fontSize: "1.35rem" };
const h1 = { fontSize: "1.55rem", lineHeight: 1.15, margin: "8px 0 4px" };
const h2 = { fontSize: "1.45rem", margin: "0 0 8px" };
const kicker = { color: "#fbbf24", fontWeight: 800, letterSpacing: "0.04em", textTransform: "uppercase", fontSize: "0.78rem" };
const mutedText = { color: "#94a3b8", lineHeight: 1.5 };
const tiny = { color: "#94a3b8", fontSize: "0.75rem", fontWeight: 600 };
const errorText = { color: "#fca5a5" };
const stat = { background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 999, padding: "6px 10px", fontWeight: 800, fontSize: "0.85rem" };
const goalCard = { background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 16, padding: 10, display: "grid", gap: 8, marginBottom: 8 };
const track = { height: 8, borderRadius: 999, background: "rgba(255,255,255,0.08)", overflow: "hidden" };
const fill = { height: "100%", background: "#fbbf24", borderRadius: 999 };
const chip = { borderRadius: 999, border: "1px solid rgba(255,255,255,0.16)", background: "transparent", color: "#e2e8f0", padding: "8px 12px", fontWeight: 700, minHeight: 44 };
const chipOn = { background: "#fbbf24", color: "#0f172a", borderColor: "#fbbf24" };
const langCard = { border: "2px solid rgba(255,255,255,0.16)", background: "rgba(255,255,255,0.06)", color: "#fff", borderRadius: 18, padding: "14px 18px", display: "grid", gap: 2, minHeight: 72, cursor: "pointer", textAlign: "left" };
const langCardOn = { borderColor: "#fbbf24", background: "rgba(251,191,36,0.14)" };
const startHere = { color: "#0f172a", background: "#fbbf24", fontWeight: 800, fontSize: "0.75rem", borderRadius: 999, padding: "4px 10px", marginBottom: 6 };
const lockHint = { color: "#e2e8f0", fontSize: "0.75rem", fontWeight: 700, textAlign: "center", marginTop: 6, lineHeight: 1.3 };
const primaryBtn = { width: "100%", minHeight: 52, border: 0, borderRadius: 999, background: "#fbbf24", color: "#0f172a", fontWeight: 800, fontSize: "1rem", cursor: "pointer" };
const secondaryBtn = { width: "100%", minHeight: 48, borderRadius: 999, border: "1px solid rgba(255,255,255,0.16)", background: "rgba(255,255,255,0.06)", color: "#fff", fontWeight: 700, cursor: "pointer" };
const textBtn = { background: "none", border: 0, color: "#cbd5e1", fontWeight: 700, padding: "10px 0", minHeight: 44, cursor: "pointer" };
const iconBtn = { width: 44, height: 44, borderRadius: 999, border: "1px solid rgba(255,255,255,0.12)", background: "rgba(255,255,255,0.06)", color: "#fff", fontWeight: 800, cursor: "pointer" };
const reviewRow = { width: "100%", marginTop: 10, padding: "12px 14px", borderRadius: 16, border: "1px solid rgba(255,255,255,0.1)", background: "rgba(255,255,255,0.05)", color: "#fff", display: "flex", justifyContent: "space-between", alignItems: "center", textAlign: "left", cursor: "pointer" };
const pill = { minWidth: 28, height: 28, borderRadius: 999, background: "#fbbf24", color: "#0f172a", fontWeight: 800, display: "inline-flex", alignItems: "center", justifyContent: "center" };
const sectionLabel = { color: "#fbbf24", fontSize: "0.78rem", letterSpacing: "0.14em", textTransform: "uppercase", margin: "0 0 8px" };
const unitTitle = { fontSize: "1rem", margin: "0 0 8px" };
const path = { display: "flex", flexDirection: "column", alignItems: "center", paddingBottom: 48 };
const connector = { width: 4, height: 18 };
const node = { width: 92, minHeight: 72, borderRadius: 24, border: "2px solid rgba(251,191,36,0.45)", background: "rgba(15,23,42,0.35)", color: "#fff", display: "grid", placeItems: "center", gap: 2, cursor: "pointer" };
const nodeCurrent = { background: "#fbbf24", color: "#0f172a", borderColor: "#fbbf24" };
const nodeDone = { background: "rgba(134,239,172,0.18)", borderColor: "#86efac" };
const nodeLocked = { opacity: 0.55, cursor: "not-allowed" };
const searchInput = { width: "100%", boxSizing: "border-box", borderRadius: 999, border: "1px solid rgba(255,255,255,0.16)", background: "rgba(255,255,255,0.07)", color: "#fff", padding: "12px 16px", fontSize: "1rem" };
const listReset = { listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 8 };
const phraseRow = { display: "flex", gap: 10, alignItems: "center", padding: "8px 4px", borderBottom: "1px solid rgba(255,255,255,0.06)" };
const completeGrid = { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, textAlign: "left", margin: "12px 0 16px" };
const bigStat = { fontSize: "1.6rem", fontWeight: 900 };
const nav = { position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)", width: "min(100%, 480px)", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 4, padding: "8px 8px calc(8px + env(safe-area-inset-bottom))", background: "rgba(15,23,42,0.94)", borderTop: "1px solid rgba(255,255,255,0.08)", zIndex: 10 };
const navBtn = { minHeight: 44, border: 0, borderRadius: 12, background: "transparent", color: "#cbd5e1", fontWeight: 700, fontSize: "0.78rem", cursor: "pointer" };
const navOn = { color: "#0f172a", background: "#fbbf24" };
const css = `
.practice-app button:focus-visible, .practice-app a:focus-visible, .practice-app input:focus-visible {
  outline: 2px solid #fbbf24;
  outline-offset: 2px;
}
.practice-app button { touch-action: manipulation; }
@media (prefers-reduced-motion: no-preference) {
  .tarsi-pop { animation: tarsi-pop 0.6s ease-out; }
}
@keyframes tarsi-pop {
  from { opacity: 0; transform: translateY(4px); }
  to { opacity: 1; transform: none; }
}
`;
