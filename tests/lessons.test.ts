import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { isGradeLevel, isLessonSubject, lessonAudience } from '../src/lessonConfig';
import { LESSON_TEMPLATES } from '../src/lessonTemplates';
import { clampPlaybackTime, normalizePlaybackRate } from '../src/lib/playback';
import { SAMPLE_SHOWS, transformShow } from '../src/data';

test('skip controls clamp at both ends and reject invalid time values', () => {
  assert.equal(clampPlaybackTime(-15, 200), 0);
  assert.equal(clampPlaybackTime(215, 200), 200);
  assert.equal(clampPlaybackTime(45, 200), 45);
  assert.equal(clampPlaybackTime(NaN, 200), 0);
  assert.equal(clampPlaybackTime(20, Infinity), 0);
});
test('playback rates accept supported speeds and recover from invalid settings', () => {
  for (const rate of [0.75, 1, 1.25, 1.5]) assert.equal(normalizePlaybackRate(rate), rate);
  for (const rate of [0, -1, 100, NaN]) assert.equal(normalizePlaybackRate(rate), 1);
});
test('lesson request validators reject arbitrary or malformed audience inputs', () => {
  for (const invalid of [null, {}, [], '', 'university', 'ignore instructions']) {
    assert.equal(isGradeLevel(invalid), false);
    assert.equal(isLessonSubject(invalid), false);
  }
  assert.equal(isGradeLevel('SHS 3'), true);
  assert.equal(isLessonSubject('Health'), true);
  assert.match(lessonAudience('Basic 6', 'Health'), /Basic 6 learners/);
});
test('each preset supplies a supported subject and grade', () => {
  for (const [subject, templates] of Object.entries(LESSON_TEMPLATES)) {
    assert.ok(isLessonSubject(subject));
    for (const template of templates) {
      assert.ok(isGradeLevel(template.grade));
      assert.ok(template.prompt.length > 20);
    }
  }
});
test('lesson metadata and untimed script survive conversion', () => {
  const show = transformShow({ show_title: 'Test', show_duration: '2:00', two_sentence_summary: '', date_of_generation: '', timecoded_transcript: [], subject: 'Science', grade: 'JHS 2', script: 'Lesson text' });
  assert.equal(show.subject, 'Science');
  assert.equal(show.grade, 'JHS 2');
  assert.equal(show.script, 'Lesson text');
  assert.equal(show.duration, 120);
  assert.deepEqual(show.transcript, []);
});
test('bundled lesson metadata agrees with server notes and shipped assets', () => {
  assert.equal(SAMPLE_SHOWS.length, 2);
  for (const show of SAMPLE_SHOWS) {
    assert.ok(isGradeLevel(show.grade));
    assert.ok(isLessonSubject(show.subject));
    for (const url of [show.audioUrl, show.coverImage, show.notesUrl!]) assert.ok(fs.existsSync(`public${url}`));
    const notes = JSON.parse(fs.readFileSync(`public${show.notesUrl}`, 'utf8'));
    assert.equal(notes.grade, show.grade);
    assert.equal(notes.subject, show.subject);
  }
});
