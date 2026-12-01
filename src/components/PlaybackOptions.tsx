import { RotateCcw, RotateCw } from 'lucide-react';
import { PLAYBACK_RATES } from '../lib/playback';
interface Props { rate: number; onRate: (rate: number) => void; onSkip: (seconds: number) => void; disabled?: boolean; }
export function PlaybackOptions({ rate, onRate, onSkip, disabled }: Props) {
  return <div className="playback-options" aria-label="Playback options">
    <button type="button" aria-label="Back 15 seconds" onClick={() => onSkip(-15)} disabled={disabled}><RotateCcw size={16} /><span>15s</span></button>
    <button type="button" aria-label="Forward 15 seconds" onClick={() => onSkip(15)} disabled={disabled}><RotateCw size={16} /><span>15s</span></button>
    <label>Speed <select aria-label="Playback speed" value={rate} onChange={event => onRate(Number(event.target.value))}>
      {PLAYBACK_RATES.map(value => <option key={value} value={value}>{value}×</option>)}
    </select></label>
  </div>;
}
