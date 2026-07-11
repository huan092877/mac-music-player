import React from 'react';
import { useNavigate } from 'react-router-dom';
import { HOT_SEARCHES } from '../core/catalog.js';
import { useUser } from '../store/UserContext.jsx';

/** 搜索发现：最近搜索 + 热门搜索（TopBar 下拉与搜索页空态共用） */
export default function SearchDiscover({ onPick, compact = false }) {
  const navigate = useNavigate();
  const { searches } = useUser();

  function pick(keyword) {
    const trimmed = String(keyword || '').trim();
    if (!trimmed) return;
    if (onPick) onPick(trimmed);
    else navigate(`/search?q=${encodeURIComponent(trimmed)}`);
  }

  return (
    <div className={`search-discover ${compact ? 'compact' : ''}`}>
      {!!searches.length && (
        <section className="gm-section">
          <div className="section-head"><h3>最近搜索</h3></div>
          <div className="suggestion-chips">
            {searches.map((item) => (
              <button key={item} type="button" onClick={() => pick(item)}>{item}</button>
            ))}
          </div>
        </section>
      )}

      <section className="gm-section">
        <div className="section-head"><h3>热门搜索</h3></div>
        <div className="hot-search-list hot-search-grid">
          {HOT_SEARCHES.map((item, index) => (
            <button key={item} type="button" onClick={() => pick(item)}>
              <span className={`hot-index n${Math.min(index + 1, 3)}`}>{index + 1}</span>
              <span>{item}</span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
