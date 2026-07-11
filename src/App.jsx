import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Sidebar from './components/Sidebar.jsx';
import TopBar from './components/TopBar.jsx';
import PlayerBar from './components/PlayerBar.jsx';
import QueueDrawer from './components/QueueDrawer.jsx';
import SettingsModal from './components/SettingsModal.jsx';
import RecognizeModal from './components/RecognizeModal.jsx';
import { UIProvider } from './store/UIContext.jsx';
import Discover from './pages/Discover.jsx';
import Browse from './pages/Browse.jsx';
import Radio from './pages/Radio.jsx';
import Rank from './pages/Rank.jsx';
import Recent from './pages/Recent.jsx';
import Artists from './pages/Artists.jsx';
import ArtistDetail from './pages/ArtistDetail.jsx';
import Albums from './pages/Albums.jsx';
import Songs from './pages/Songs.jsx';
import PlaylistDetail from './pages/PlaylistDetail.jsx';
import UserPlaylistDetail from './pages/UserPlaylistDetail.jsx';
import AlbumDetail from './pages/AlbumDetail.jsx';
import LocalMusic from './pages/LocalMusic.jsx';
import Search from './pages/Search.jsx';
import NowPlaying from './pages/NowPlaying.jsx';
import Profile from './pages/Profile.jsx';
import Favorites from './pages/Favorites.jsx';
import Videos from './pages/Videos.jsx';

export default function App() {
  const [settingsOpen, setSettingsOpen] = React.useState(false);
  const [recognizeOpen, setRecognizeOpen] = React.useState(false);
  const location = useLocation();
  const mainRef = React.useRef(null);

  // 切换页面时回到顶部
  React.useEffect(() => {
    mainRef.current?.scrollTo({ top: 0 });
  }, [location.pathname]);

  const openSettings = React.useCallback(() => setSettingsOpen(true), []);

  return (
    <UIProvider openSettings={openSettings}>
    <div className="gm-shell">
      <Sidebar />

      <div className="gm-main-col">
        <TopBar onOpenSettings={() => setSettingsOpen(true)}
          onOpenRecognize={() => setRecognizeOpen(true)} />
        <main className="gm-main" ref={mainRef}>
          {/* key=pathname 让每次路由切换都触发页面进场动画 */}
          <div className="gm-route" key={location.pathname + location.search}>
            <Routes location={location}>
              <Route path="/" element={<Discover />} />
              <Route path="/browse" element={<Browse />} />
              <Route path="/radio" element={<Radio />} />
              <Route path="/rank" element={<Rank />} />
              <Route path="/recent" element={<Recent />} />
              <Route path="/artists" element={<Artists />} />
              <Route path="/artist/:id" element={<ArtistDetail />} />
              <Route path="/albums" element={<Albums />} />
              <Route path="/songs" element={<Songs />} />
              <Route path="/playlist/:id" element={<PlaylistDetail />} />
              <Route path="/my-playlist/:id" element={<UserPlaylistDetail />} />
              <Route path="/album/:id" element={<AlbumDetail />} />
              <Route path="/local" element={<LocalMusic />} />
              <Route path="/videos" element={<Videos />} />
              <Route path="/search" element={<Search />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/favorites" element={<Favorites />} />
              <Route path="*" element={<Discover />} />
            </Routes>
          </div>
        </main>
      </div>

      <PlayerBar />
      <QueueDrawer />
      <NowPlaying />
      <SettingsModal open={settingsOpen} onClose={() => setSettingsOpen(false)} />
      <RecognizeModal open={recognizeOpen} onClose={() => setRecognizeOpen(false)}
        onOpenSettings={openSettings} />
    </div>
    </UIProvider>
  );
}
