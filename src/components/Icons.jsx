import React from 'react';

export function MicIcon({ className = '', listening = false }) {
  return (
    <svg className={`cm-icon mic-icon ${listening ? 'listening' : ''} ${className}`} viewBox="0 0 24 24" aria-hidden="true">
      <path className="icon-glow" d="M12 3.2a3.4 3.4 0 0 0-3.4 3.4v4.6a3.4 3.4 0 0 0 6.8 0V6.6A3.4 3.4 0 0 0 12 3.2Z" />
      <path d="M12 3.2a3.4 3.4 0 0 0-3.4 3.4v4.6a3.4 3.4 0 0 0 6.8 0V6.6A3.4 3.4 0 0 0 12 3.2Z" />
      <path d="M5.4 10.5v.8a6.6 6.6 0 0 0 13.2 0v-.8" />
      <path d="M12 17.9v3" />
      <path d="M8.4 20.8h7.2" />
      <path className="icon-spark" d="M17.4 4.4l1.1-1.2M19.4 7h1.7M5.5 7H3.8" />
    </svg>
  );
}

export function VolumeIcon({ muted = false, className = '' }) {
  return (
    <svg className={`cm-icon volume-icon ${muted ? 'muted' : ''} ${className}`} viewBox="0 0 24 24" aria-hidden="true">
      <path className="icon-glow" d="M4 9.4v5.2h3.4l4.9 3.8V5.6L7.4 9.4H4Z" />
      <path d="M4 9.4v5.2h3.4l4.9 3.8V5.6L7.4 9.4H4Z" />
      {muted ? (
        <>
          <path className="volume-x" d="m17.1 9.1 4 4M21.1 9.1l-4 4" />
          <path className="volume-wave quiet" d="M15.2 10.2a3.4 3.4 0 0 1 0 3.6" />
        </>
      ) : (
        <>
          <path className="volume-wave quiet" d="M15.2 8.9a5.2 5.2 0 0 1 0 6.2" />
          <path className="volume-wave loud" d="M18.2 6.3a8.5 8.5 0 0 1 0 11.4" />
        </>
      )}
    </svg>
  );
}
