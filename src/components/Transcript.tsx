import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TranscriptLine } from '../types';

interface TranscriptProps {
  script?: string;
  transcript: TranscriptLine[];
  currentTime: number;
  onSeek: (time: number) => void;
}

export function Transcript({ transcript, currentTime, onSeek, script }: TranscriptProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const activeLineRef = useRef<HTMLDivElement>(null);

  const activeIndex = transcript.findIndex(line => currentTime >= line.start && currentTime < line.end);
  const lastIndexRef = useRef<number>(-1);

  useEffect(() => {
    if (activeIndex !== lastIndexRef.current && activeIndex !== -1) {
      const isJump = Math.abs(activeIndex - lastIndexRef.current) > 1;
      lastIndexRef.current = activeIndex;
      
      const container = containerRef.current;
      const element = document.getElementById(`transcript-line-${activeIndex}`);
      
      if (container && element) {
        let targetScrollTop = 0;
        const prevElement = document.getElementById(`transcript-line-${activeIndex - 1}`);
        
        if (prevElement) {
          // Align the previous element to the top, accounting for the 80px (pt-20) padding
          // This perfectly positions the active element as "second from the top"
          targetScrollTop = prevElement.offsetTop - 80;
        }
        
        container.scrollTo({
          top: Math.max(0, targetScrollTop),
          behavior: isJump ? 'auto' : 'smooth'
        });
      }
    }
  }, [activeIndex]);

  return (
    <div 
      ref={containerRef}
      className="relative h-full overflow-y-auto scrollbar-hide px-4 md:px-8 pt-20 pb-80"
    >
      {transcript.length === 0 && (
        <div className="max-w-2xl mx-auto space-y-6 text-slate-700 leading-relaxed">
          <h2 className="text-lg font-semibold text-slate-900">Lesson script</h2>
          <p className="text-sm text-slate-500">{script ? 'Original script · playback timestamps are not available.' : 'A transcript is not available for this episode.'}</p>
          {script?.split(/\n\s*\n/).filter(Boolean).map((paragraph, index) => <p key={index}>{paragraph}</p>)}
        </div>
      )}
      <div className="flex flex-col gap-10">
        {transcript.map((line, index) => {
          const isActive = currentTime >= line.start && currentTime < line.end;
          
          return (
            <motion.div
              key={`${line.start}-${index}`}
              id={`transcript-line-${index}`}
              ref={isActive ? activeLineRef : null}
              initial={{ opacity: 0.1 }}
              animate={{ 
                opacity: 1,
              }}
              role="button"
              tabIndex={0}
              aria-label={`Seek to ${formatTime(line.start)}`}
              onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); onSeek(line.start); } }}
              onClick={() => onSeek(line.start)}
              className="relative cursor-pointer transition-all duration-500 group pl-5 md:pl-8"
            >
              {isActive && (
                <motion.div 
                  layoutId="activeBar"
                  className="absolute left-0 top-1 bottom-1 w-1 bg-blue-900 rounded-full "
                />
              )}
              
              <div className="flex gap-4 md:gap-8 items-start">
                <span className={`font-mono text-xs pt-0.5 tracking-wider w-12 shrink-0 ${isActive ? 'text-blue-900 font-bold' : 'text-slate-500 font-semibold'}`}>
                  {formatTime(line.start)}
                </span>
                <div className="flex flex-col gap-2.5">
                  {line.speaker && (
                    <span className={`text-[10px] uppercase tracking-[0.25em] font-extrabold mt-0.5 ${isActive ? 'text-blue-900' : 'text-slate-600'}`}>
                      {line.speaker}
                    </span>
                  )}
                  <p className={`leading-snug transition-all duration-500 text-base md:text-lg font-normal tracking-normal ${
                    isActive 
                      ? 'text-slate-900'
                      : 'text-slate-600 group-hover:text-slate-900'
                  }`}>
                    {line.text}
                  </p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

function formatTime(seconds: number) {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}
