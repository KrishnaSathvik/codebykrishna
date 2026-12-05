"use client";
import { useState } from "react";

// Shows the thumbnail; tapping it swaps in the YouTube player right on the page.
export default function VideoCard({ id, title, meta, big = false }: { id: string; title: string; meta: string; big?: boolean }) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className={big ? "vid big" : "vid"}>
      <div className="th">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&rel=0`}
            title={title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        ) : (
          <button className="poster" onClick={() => setPlaying(true)} aria-label={`Play ${title}`}>
            <img src={`https://i.ytimg.com/vi/${id}/${big ? "maxresdefault" : "hqdefault"}.jpg`} alt="" loading="lazy" />
            <span className="play">
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                <path d="M8 5v14l11-7z" fill="#fff" />
              </svg>
            </span>
          </button>
        )}
      </div>
      <a className="vt" href={`https://www.youtube.com/watch?v=${id}`} target="_blank" rel="noopener noreferrer">
        {title}
      </a>
      <span className="vm">{meta}</span>
    </div>
  );
}
