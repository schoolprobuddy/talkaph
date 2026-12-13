import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { CEBUANO_AUDIO, CEBUANO_LESSONS } from "./cebuano-data.js";
import { ILONGGO_AUDIO, ILONGGO_LESSONS } from "./ilonggo-data.js";
import { TAGALOG_AUDIO, TAGALOG_LESSONS } from "./tagalog-data.js";
import { AUDIO_COMING_SOON, buildExercises, courses, isAudioComingSoon } from "./index.js";
import { ExerciseCard } from "../../components/practice/exercises.mjs";

const PUBLIC = path.join(process.cwd(), "public");
const SOURCES = [
  ["tagalog", TAGALOG_AUDIO, TAGALOG_LESSONS],
  ["cebuano", CEBUANO_AUDIO, CEBUANO_LESSONS],
  ["ilonggo", ILONGGO_AUDIO, ILONGGO_LESSONS],
];

function phraseTexts(unit) {
  const texts = [];
  for (const row of unit.rows) {
    const cells = unit.hasFormal ? [row[0], row[1]] : [row[0]];
    for (const text of cells) {
      if (!text || text === "—" || text === "-" || text === "...") continue;
      texts.push(text);
    }
  }
  return texts;
}

test("every lesson-table phrase has a real audio file or is one of the three coming-soon lines", () => {
  assert.deepEqual(
    AUDIO_COMING_SOON.map((item) => `${item.lang}:${item.text}`),
    ["cebuano:Manghod", "cebuano:Kumusta na man?", "cebuano:Asa man ni?"],
  );
  const seenSoon = new Set();
  for (const [lang, audio, lessons] of SOURCES) {
    for (const units of Object.values(lessons)) {
      for (const unit of units) {
        for (const text of phraseTexts(unit)) {
          if (isAudioComingSoon(lang, text)) {
            seenSoon.add(`${lang}:${text}`);
            assert.equal(audio[text], undefined, `${lang} ${text} must not reuse another clip`);
            continue;
          }
          const file = audio[text];
          assert.ok(file, `${lang} “${text}” has no audio and is not coming soon`);
          assert.equal(fs.existsSync(path.join(PUBLIC, file)), true, file);
        }
      }
    }
  }
  assert.equal(seenSoon.size, 3);
  for (const item of AUDIO_COMING_SOON) {
    const phrase = courses[item.lang].phrases.find((entry) => entry.text === item.text);
    assert.ok(phrase, item.text);
    assert.equal(phrase.audio, "");
    assert.equal(phrase.comingSoon, true);
    assert.equal(phrase.english, item.english);
  }
});

test("existing phrase ids stay tied to their audio filenames", () => {
  const kumusta = courses.tagalog.phrases.find((phrase) => phrase.text === "Kumusta po kayo?");
  assert.ok(kumusta);
  assert.match(kumusta.id, /^tagalog:/);
  assert.equal(kumusta.id.includes(":soon:"), false);
  assert.equal(kumusta.audio.endsWith(".mp3"), true);
});

test("no listen exercise or flashcard targets a phrase without audio", () => {
  const family = courses.cebuano.lessons.find((lesson) => lesson.id === "cb-b3-1");
  assert.ok(family.phrases.some((phrase) => phrase.text === "Manghod" && !phrase.audio));
  for (const course of Object.values(courses)) {
    for (const lesson of course.lessons) {
      const exercises = buildExercises(lesson.phrases, course.phrases, lesson.id);
      for (const exercise of exercises) {
        if (exercise.type !== "listen-meaning" && exercise.type !== "listen-phrase" && exercise.type !== "flashcard") {
          continue;
        }
        const phrase = course.phrases.find((item) => item.id === exercise.phraseId);
        assert.ok(phrase?.audio, `${lesson.id} ${exercise.type} targets ${phrase?.text || exercise.phraseId}`);
      }
    }
  }
});

test("every exercise type renders a play button", () => {
  const lesson = courses.tagalog.lessons[0];
  const exercises = buildExercises(lesson.phrases, courses.tagalog.phrases, lesson.id);
  for (const type of ["listen-meaning", "read-phrase", "listen-phrase", "match", "flashcard"]) {
    const exercise = exercises.find((item) => item.type === type);
    assert.ok(exercise, type);
    const html = renderToStaticMarkup(createElement(ExerciseCard, { exercise, onResult() {} }));
    assert.match(html, /data-exercise-type="/);
    assert.match(html, /data-testid="play-audio"/, type);
    assert.match(html, /aria-label="Play /, type);
    assert.match(html, /min-height:48px|min-height:72px|min-height:96px/, type);
    assert.equal(html.includes("Audio coming soon"), false, type);
  }
});

test("the three unrecorded Cebuano phrases show Audio coming soon and no play button", () => {
  for (const item of AUDIO_COMING_SOON) {
    const phrase = courses.cebuano.phrases.find((entry) => entry.text === item.text);
    const html = renderToStaticMarkup(createElement(ExerciseCard, {
      exercise: { id: "soon", type: "flashcard", phraseId: phrase.id },
      onResult() {},
    }));
    assert.match(html, /Audio coming soon/);
    assert.equal(html.includes("play-audio"), false, item.text);
    assert.equal(html.includes("new_il_manghod"), false, item.text);
  }
});
