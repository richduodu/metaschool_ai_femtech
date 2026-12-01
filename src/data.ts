import sampleShows from './sampleShows.json';
import { RadioShow, RawRadioShow } from './types';

export const DEFAULT_COVER_IMAGE = '/shows/lesson-placeholder.svg';

function parseTimecode(time: string): number {
  const parts = String(time || "0:00").split(':').map(Number);
  const mins = Number.isFinite(parts[0]) ? parts[0] : 0;
  const secs = Number.isFinite(parts[1]) ? parts[1] : 0;
  return mins * 60 + secs;
}

export function transformShow(raw: RawRadioShow): RadioShow {
  const rawLines = Array.isArray(raw.timecoded_transcript) ? raw.timecoded_transcript : [];
  const transcript = rawLines.map((line, i, arr) => {
    const start = parseTimecode(line.timecode);
    const nextLine = arr[i + 1];
    const end = nextLine ? parseTimecode(nextLine.timecode) : parseTimecode(raw.show_duration);
    
    return {
      start,
      end,
      speaker: line.speaker,
      text: line.text,
    };
  });

  return {
    title: raw.show_title,
    subject: raw.subject,
    grade: raw.grade,
    duration: parseTimecode(raw.show_duration),
    summary: raw.two_sentence_summary,
    date: raw.date_of_generation,
    host: rawLines[0]?.speaker || "Paul",
    coverImage: raw.coverImage || DEFAULT_COVER_IMAGE,
    audioUrl: raw.audioUrl || "",
    notesUrl: raw.notesUrl,
    transcript,
    script: raw.script,
  };
}

export const SAMPLE_SHOWS: RadioShow[] = sampleShows.map(transformShow);
