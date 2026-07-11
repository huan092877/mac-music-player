import React from 'react';
import { useSearchParams } from 'react-router-dom';
import TrackList from '../components/TrackList.jsx';
import SearchDiscover from '../components/SearchDiscover.jsx';
import * as apiProvider from '../core/apiProvider.js';
import { allSongs } from '../core/catalog.js';
import { useUI } from '../store/UIContext.jsx';
import { useUser } from '../store/UserContext.jsx';

/** 实时跟踪 API 配置：设置弹窗里一改，这里立即拿到新值 */
function useApiConfig() {
  const [config, setConfig] = React.useState(() => apiProvider.loadConfig());
  React.useEffect(() => {
    const onChange = () => setConfig(apiProvider.loadConfig());
    window.addEventListener('gm-api-config-changed', onChange);
    return () => window.removeEventListener('gm-api-config-changed', onChange);
  }, []);
  return config;
}

function SearchPagination({ page, total, pageSize, hasMore, onPageChange }) {
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  if (totalPages <= 1 && !hasMore) return null;

  const pages = [];
  const windowSize = 5;
  let start = Math.max(1, page - Math.floor(windowSize / 2));
  let end = Math.min(totalPages, start + windowSize - 1);
  start = Math.max(1, end - windowSize + 1);
  for (let i = start; i <= end; i++) pages.push(i);

  return (
    <div className="gm-pagination">
      <span className="pg-meta">
        共 {total} 首 · 第 {page}/{totalPages} 页 · 每页 {pageSize} 首
      </span>
      <div className="pg-buttons">
        <button className="gm-pill" disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}>上一页</button>
        {pages.map((p) => (
          <button key={p} className={`gm-pill ${p === page ? 'primary' : ''}`}
            onClick={() => onPageChange(p)}>{p}</button>
        ))}
        <button className="gm-pill" disabled={!hasMore && page >= totalPages}
          onClick={() => onPageChange(page + 1)}>下一页</button>
      </div>
    </div>
  );
}

export default function Search() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const page = Math.max(1, Number(searchParams.get('page')) || 1);
  const { openSettings } = useUI();
  const { recordSearch } = useUser();
  const apiConfig = useApiConfig();
  const apiReady = apiConfig.enabled && apiConfig.baseUrl;

  // 记录搜索历史，供「猜你喜欢」使用
  React.useEffect(() => {
    if (query.trim()) recordSearch(query);
  }, [query, recordSearch]);

  const [apiHits, setApiHits] = React.useState([]);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState('');
  const [pagination, setPagination] = React.useState({
    page: 1, pageSize: 30, total: 0, hasMore: false,
  });

  // 本地演示曲库的即时过滤结果
  const localHits = React.useMemo(() => {
    const keyword = query.trim().toLowerCase();
    if (!keyword) return [];
    return allSongs.filter((item) =>
      item.track.title.toLowerCase().includes(keyword)
      || (item.track.artist || item.album.artist).toLowerCase().includes(keyword)
      || item.album.title.toLowerCase().includes(keyword));
  }, [query]);

  React.useEffect(() => {
    const keyword = query.trim();
    if (!keyword || !apiReady) {
      setApiHits([]);
      setPagination({ page: 1, pageSize: 30, total: 0, hasMore: false });
      setLoading(false);
      setError('');
      return undefined;
    }

    let cancelled = false;
    setLoading(true);
    setError('');
    const timer = setTimeout(() => {
      apiProvider.search(keyword, { config: apiConfig, page })
        .then((result) => {
          if (cancelled) return;
          setApiHits(result.items);
          setPagination({
            page: result.page,
            pageSize: result.pageSize,
            total: result.total,
            hasMore: result.hasMore,
          });
        })
        .catch((err) => {
          if (!cancelled) {
            setApiHits([]);
            setPagination({ page: 1, pageSize: 30, total: 0, hasMore: false });
            setError(err?.message || 'API 搜索失败');
          }
        })
        .finally(() => { if (!cancelled) setLoading(false); });
    }, 320);

    return () => { cancelled = true; clearTimeout(timer); };
  }, [query, page, apiConfig, apiReady]);

  function goPage(nextPage) {
    const trimmed = query.trim();
    if (!trimmed || nextPage < 1) return;
    const params = new URLSearchParams({ q: trimmed });
    if (nextPage > 1) params.set('page', String(nextPage));
    setSearchParams(params);
  }

  const listStartIndex = (pagination.page - 1) * pagination.pageSize;

  return (
    <div className="gm-page">
      <h2 className="gm-page-title">{query.trim() ? `「${query}」的搜索结果` : '搜索'}</h2>

      {!query.trim() && (
        <SearchDiscover onPick={(keyword) => {
          const params = new URLSearchParams({ q: keyword });
          setSearchParams(params);
        }} />
      )}

      {query.trim() && (
        <>
          <section className="gm-section">
            <div className="section-head">
              <h3>在线结果</h3>
              {apiReady && pagination.total > 0 && (
                <span className="gm-link">共 {pagination.total} 首</span>
              )}
            </div>
            {!apiReady && (
              <div className="gm-empty">
                在线搜索未启用：需要先启用 API 并填写 Base URL。
                <div style={{ marginTop: 12 }}>
                  <button className="gm-pill primary" onClick={openSettings}>去设置里启用</button>
                </div>
              </div>
            )}
            {apiReady && loading && <div className="gm-empty">正在通过 API 搜索…</div>}
            {apiReady && error && <div className="gm-empty error">{error}</div>}
            {apiReady && !loading && !error && (apiHits.length
              ? (
                <>
                  <TrackList items={apiHits} startIndex={listStartIndex} />
                  <SearchPagination
                    page={pagination.page}
                    total={pagination.total}
                    pageSize={pagination.pageSize}
                    hasMore={pagination.hasMore}
                    onPageChange={goPage}
                  />
                </>
              )
              : <div className="gm-empty">API 没有返回结果</div>)}
          </section>

          {localHits.length > 0 && (
            <section className="gm-section">
              <div className="section-head"><h3>曲库结果</h3></div>
              <TrackList items={localHits} />
            </section>
          )}
        </>
      )}
    </div>
  );
}
