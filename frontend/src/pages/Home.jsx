import React, { useState, useEffect } from 'react';
import VideoPlayer from '../components/VideoPlayer';
import OverlayEditor from '../components/OverlayEditor';
import StreamSettings from '../components/StreamSettings';
import { overlayAPI, streamAPI } from '../services/api';
import toast, { Toaster } from 'react-hot-toast';

const Home = () => {
  const [overlays, setOverlays] = useState([]);
  const [streamSettings, setStreamSettings] = useState({
    rtsp_url: '',
    volume: 50,
    autoplay: false
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [overlaysRes, settingsRes] = await Promise.all([
        overlayAPI.getAll(),
        streamAPI.getSettings()
      ]);

      if (overlaysRes.success) {
        setOverlays(overlaysRes.data);
      }

      if (settingsRes.success) {
        setStreamSettings(settingsRes.data);
      }
    } catch (error) {
      toast.error('Failed to load data');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleSettingsUpdate = (newSettings) => {
    setStreamSettings(newSettings);
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="home-page">
      <Toaster position="top-right" />
      
      <header className="app-header">
        <h1>🎥 RTSP Livestream Platform</h1>
        <p>Professional Video Streaming with Custom Overlays</p>
      </header>

      <main className="app-content">
        <section className="video-section">
          <VideoPlayer 
            rtspUrl={streamSettings.rtsp_url} 
            overlays={overlays.filter(o => o.visible)}
          />
        </section>

        <div className="controls-grid">
          <section className="control-section">
            <OverlayEditor 
              overlays={overlays} 
              setOverlays={setOverlays}
            />
          </section>

          <section className="control-section">
            <StreamSettings 
              onSettingsUpdate={handleSettingsUpdate}
            />
          </section>
        </div>
      </main>

      <footer className="app-footer">
        <p>Built with React + Flask + MongoDB Atlas</p>
        <p>Portfolio Project - Full Stack Developer</p>
      </footer>
    </div>
  );
};

export default Home;