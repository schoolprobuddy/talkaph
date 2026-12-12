import { createElement, useState } from "react";
import { phrasesById } from "../../lib/phrases/index.js";
import { PlayControl, playFile } from "./PlayControl.mjs";

const kicker = { color: "#fbbf24", fontWeight: 800, letterSpacing: "0.04em", textTransform: "uppercase", fontSize: "0.78rem" };
const mutedText = { color: "#94a3b8", lineHeight: 1.5 };
const promptCard = { background: "rgba(255,255,255,0.06)", borderRadius: 20, padding: "22px 16px", textAlign: "center", fontSize: "1.35rem", fontWeight: 800, margin: "8px 0 16px" };
const primaryBtn = { width: "100%", minHeight: 52, border: 0, borderRadius: 999, background: "#fbbf24", color: "#0f172a", fontWeight: 800, fontSize: "1rem", cursor: "pointer" };
const secondaryBtn = { width: "100%", minHeight: 48, borderRadius: 999, border: "1px solid rgba(255,255,255,0.16)", background: "rgba(255,255,255,0.06)", color: "#fff", fontWeight: 700, cursor: "pointer" };
const choiceBtn = { width: "100%", textAlign: "left", minHeight: 52, padding: "12px 14px", borderRadius: 16, border: "1px solid rgba(255,255,255,0.14)", background: "rgba(255,255,255,0.05)", color: "#fff", fontWeight: 700, fontSize: "1.02rem", cursor: "pointer" };
const choiceRight = { ...choiceBtn, background: "rgba(134,239,172,0.2)", borderColor: "#86efac" };
const choiceWrong = { ...choiceBtn, background: "rgba(252,165,165,0.16)", borderColor: "#fca5a5" };
const choiceDim = { ...choiceBtn, opacity: 0.55 };
const matchBtn = { minHeight: 64, width: "100%", borderRadius: 14, border: "1px solid rgba(255,255,255,0.14)", background: "rgba(255,255,255,0.05)", color: "#fff", fontWeight: 700, padding: 8, cursor: "pointer" };
const matchOn = { borderColor: "#fbbf24", background: "rgba(251,191,36,0.15)" };
const matchDone = { borderColor: "#86efac", background: "rgba(134,239,172,0.16)", opacity: 0.7 };
const optionRow = { display: "flex", gap: 8, alignItems: "center" };

const PROMPTS = {
  "listen-meaning": "Listen and choose the meaning",
  "read-phrase": "Read the English and choose the phrase",
  "listen-phrase": "Listen and choose the written phrase",
};

export function ExerciseCard({ exercise, onResult }) {
  if (exercise.type === "match") return createElement(MatchExercise, { exercise, onResult });
  if (exercise.type === "flashcard") return createElement(FlashExercise, { exercise, onResult });
  return createElement(ChoiceExercise, { exercise, onResult });
}

function ChoiceExercise({ exercise, onResult }) {
  const [picked, setPicked] = useState(null);
  const phrase = phrasesById.get(exercise.phraseId);
  const showOptionAudio = exercise.type === "read-phrase";

  function pick(id) {
    if (picked) return;
    setPicked(id);
    playFile(phrase.audio);
  }

  const prompt = exercise.type === "read-phrase"
    ? createElement("div", { style: promptCard }, exercise.prompt)
    : createElement("div", { style: { display: "grid", justifyItems: "center", margin: "8px 0 18px" } },
        createElement(PlayControl, { phrase, size: 96, prominent: true }));

  return createElement(
    "section",
    { "data-exercise-type": exercise.type, "data-answer-id": exercise.answerId, "aria-live": "polite" },
    createElement("p", { style: kicker }, PROMPTS[exercise.type]),
    prompt,
    createElement(
      "div",
      { style: { display: "grid", gap: 10 } },
      exercise.options.map((option) => {
        const isAnswer = option.id === exercise.answerId;
        const isPicked = option.id === picked;
        const tone = !picked ? choiceBtn : isAnswer ? choiceRight : isPicked ? choiceWrong : choiceDim;
        const choice = createElement(
          "button",
          {
            key: option.id,
            type: "button",
            "data-testid": "choice",
            "data-choice-id": option.id,
            lang: exercise.type === "listen-meaning" ? "en" : "tl",
            onClick: () => pick(option.id),
            style: { ...tone, flex: 1 },
          },
          option.label,
        );
        if (!showOptionAudio) return choice;
        return createElement(
          "div",
          { key: option.id, style: optionRow },
          createElement(PlayControl, { phrase: phrasesById.get(option.id), size: 48 }),
          choice,
        );
      }),
    ),
    picked && createElement(
      "div",
      { style: { marginTop: 16 } },
      createElement("p", { style: { fontWeight: 800, color: picked === exercise.answerId ? "#86efac" : "#fca5a5" } },
        picked === exercise.answerId ? "Correct" : "Not quite"),
      createElement("p", { lang: "tl", style: { fontWeight: 800, margin: "4px 0" } }, phrase.text),
      createElement("p", { style: { ...mutedText, marginTop: 0 } }, phrase.english),
      createElement(
        "button",
        {
          type: "button",
          "data-testid": "continue",
          style: primaryBtn,
          onClick: () => onResult({
            type: exercise.type,
            correct: picked === exercise.answerId,
            grades: [{ id: phrase.id, correct: picked === exercise.answerId }],
          }),
        },
        "Continue",
      ),
    ),
  );
}

function MatchExercise({ exercise, onResult }) {
  const [leftId, setLeftId] = useState(null);
  const [done, setDone] = useState({});
  const [missed, setMissed] = useState({});
  const [mistakes, setMistakes] = useState(0);
  const [note, setNote] = useState("");
  const right = exercise.rightOrder.map((id) => exercise.pairs.find((pair) => pair.id === id));
  const finished = Object.keys(done).length === exercise.pairs.length;

  function chooseLeft(id) {
    if (done[id]) return;
    setLeftId(id);
    setNote("");
  }

  function chooseRight(id) {
    if (done[id] || !leftId) {
      if (!leftId) setNote("Choose a phrase first.");
      return;
    }
    if (leftId === id) {
      playFile(phrasesById.get(id).audio);
      setDone((prev) => ({ ...prev, [id]: true }));
      setLeftId(null);
      setNote("Correct");
      return;
    }
    playFile(phrasesById.get(leftId).audio);
    setMissed((prev) => ({ ...prev, [leftId]: true }));
    setMistakes((count) => count + 1);
    setLeftId(null);
    setNote("Not a match");
  }

  return createElement(
    "section",
    { "data-exercise-type": "match", "aria-live": "polite" },
    createElement("p", { style: kicker }, "Match the pairs"),
    createElement(
      "div",
      { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 } },
      createElement(
        "div",
        { style: { display: "grid", gap: 8 } },
        exercise.pairs.map((pair) => createElement(
          "div",
          { key: pair.id, style: optionRow },
          createElement(PlayControl, { phrase: phrasesById.get(pair.id), size: 48 }),
          createElement(
            "button",
            {
              type: "button",
              "data-testid": "match-left",
              "data-pair-id": pair.id,
              lang: "tl",
              disabled: Boolean(done[pair.id]),
              onClick: () => chooseLeft(pair.id),
              style: {
                ...matchBtn,
                ...(leftId === pair.id ? matchOn : null),
                ...(done[pair.id] ? matchDone : null),
              },
            },
            pair.text,
          ),
        )),
      ),
      createElement(
        "div",
        { style: { display: "grid", gap: 8 } },
        right.map((pair) => createElement(
          "button",
          {
            key: pair.id,
            type: "button",
            "data-testid": "match-right",
            "data-pair-id": pair.id,
            lang: "en",
            disabled: Boolean(done[pair.id]),
            onClick: () => chooseRight(pair.id),
            style: { ...matchBtn, ...(done[pair.id] ? matchDone : null) },
          },
          pair.english,
        )),
      ),
    ),
    note && createElement("p", { style: { fontWeight: 700 } }, note),
    finished && createElement(
      "button",
      {
        type: "button",
        "data-testid": "continue",
        style: { ...primaryBtn, marginTop: 16 },
        onClick: () => onResult({
          type: "match",
          correct: mistakes === 0,
          grades: exercise.pairs.map((pair) => ({ id: pair.id, correct: !missed[pair.id] })),
        }),
      },
      "Continue",
    ),
  );
}

function FlashExercise({ exercise, onResult }) {
  const [revealed, setRevealed] = useState(false);
  const phrase = phrasesById.get(exercise.phraseId);

  function rate(knew) {
    onResult({
      type: "flashcard",
      correct: knew,
      grades: [{ id: phrase.id, correct: knew }],
    });
  }

  return createElement(
    "section",
    { "data-exercise-type": "flashcard" },
    createElement("p", { style: kicker }, "Flashcard"),
    createElement(
      "div",
      { style: promptCard },
      createElement("div", { lang: "tl", style: { fontSize: "1.6rem", fontWeight: 800 } }, phrase.text),
      revealed && createElement("div", { style: { marginTop: 8, color: "#94a3b8", fontSize: "1rem", fontWeight: 600 } }, phrase.english),
    ),
    createElement("div", { style: { display: "grid", justifyItems: "center", marginBottom: 12 } },
      createElement(PlayControl, { phrase, size: 72, prominent: true })),
    !revealed
      ? createElement(
          "button",
          {
            type: "button",
            "data-testid": "show-meaning",
            style: primaryBtn,
            onClick: () => {
              setRevealed(true);
              playFile(phrase.audio);
            },
          },
          "Show meaning",
        )
      : createElement(
          "div",
          { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 } },
          createElement("button", { type: "button", "data-testid": "didnt-know", style: secondaryBtn, onClick: () => rate(false) }, "Didn't know"),
          createElement("button", { type: "button", "data-testid": "knew-it", style: primaryBtn, onClick: () => rate(true) }, "Knew it"),
        ),
  );
}
