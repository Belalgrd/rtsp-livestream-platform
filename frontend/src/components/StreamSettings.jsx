import React, { useState, useEffect } from 'react';
import { FaSave, FaCog } from 'react-icons/fa';
import toast from 'react-hot-toast';
import { streamAPI } from '../services/api';
import '../styles/StreamSettings.css';

const StreamSettings = ({ onSettingsUpdate }) => {
  const [settings, setSettings] = useState({
    rtsp_url: '',
    volume: 50,
    autoplay: false
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const response = await streamAPI.getSettings();
      if (response.success) {
        setSettings(response.data);
      }
    } catch (error) {
      console.error('Failed to load settings:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await streamAPI.updateSettings(settings);
      if (response.success) {
        toast.success('Settings saved!');
        if (onSettingsUpdate) {
          onSettingsUpdate(response.data);
        }
      }
    } catch (error) {
      toast.error('Failed to save settings');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="stream-settings">
      <div className="settings-header">
        <h2><FaCog /> Stream Settings</h2>
      </div>

      <form onSubmit={handleSubmit} className="settings-form">
        <div className="form-group">
          <label>RTSP URL</label>
          <input
            type="text"
            placeholder="rtsp://example.com/stream"
            value={settings.rtsp_url}
            onChange={(e) => setSettings({...settings, rtsp_url: e.target.value})}
          />
          <small>Enter your RTSP stream URL or use a test stream</small>
        </div>

        <div className="form-group">
          <label>Default Volume: {settings.volume}%</label>
          <input
            type="range"
            min="0"
            max="100"
            value={settings.volume}
            onChange={(e) => setSettings({...settings, volume: parseInt(e.target.value)})}
            className="volume-slider"
          />
        </div>

        <div className="form-group checkbox-group">
          <label>
            <input
              type="checkbox"
              checked={settings.autoplay}
              onChange={(e) => setSettings({...settings, autoplay: e.target.checked})}
            />
            <span>Autoplay on load</span>
          </label>
        </div>

        <button type="submit" className="btn-save" disabled={loading}>
          <FaSave /> {loading ? 'Saving...' : 'Save Settings'}
        </button>
      </form>

      <div className="test-streams">
        <h3>📺 Test Streams</h3>
        <p>Try these sample streams:</p>
        <div className="stream-suggestions">
          <button
            type="button"
            onClick={() => setSettings({...settings, rtsp_url: 'rtsp://wowzaec2demo.streamlock.net/vod/mp4:BigBuckBunny_115k.mp4'})}
            className="stream-btn"
          >
            Big Buck Bunny (Sample)
          </button>
        </div>
        <small>Note: RTSP requires a media server. For demo, you can use HLS/HTTP URLs.</small>
      </div>
    </div>
  );
};

export default StreamSettings;