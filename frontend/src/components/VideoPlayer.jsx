import React, { useRef, useState, useEffect } from 'react';
import { FaPlay, FaPause, FaVolumeUp, FaVolumeMute } from 'react-icons/fa';
import '../styles/VideoPlayer.css';

const VideoPlayer = ({ rtspUrl, overlays = [] }) => {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(50);
  const [isMuted, setIsMuted] = useState(false);

  const handlePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play().catch(err => console.error(err));
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleVolumeChange = (e) => {
    const newVolume = e.target.value;
    setVolume(newVolume);
    if (videoRef.current) {
      videoRef.current.volume = newVolume / 100;
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <div className="video-player-container">
      <div className="video-wrapper">
        {rtspUrl ? (
          <>
            <video
              ref={videoRef}
              className="video-element"
              src={rtspUrl}
              controls={false}
            />
            
            {overlays.map((overlay) => (
              overlay.visible && (
                <div
                  key={overlay._id}
                  className="video-overlay"
                  style={{
                    position: 'absolute',
                    left: `${overlay.position.x}px`,
                    top: `${overlay.position.y}px`,
                    ...overlay.style
                  }}
                >
                  {overlay.type === 'text' ? (
                    <span>{overlay.content}</span>
                  ) : (
                    <img src={overlay.content} alt={overlay.name} />
                  )}
                </div>
              )
            ))}
          </>
        ) : (
          <div className="no-stream">
            <h3>📹 No Stream URL</h3>
            <p>Configure RTSP URL in settings</p>
          </div>
        )}
      </div>

      <div className="video-controls">
        <button className="control-btn" onClick={handlePlayPause}>
          {isPlaying ? <FaPause /> : <FaPlay />}
        </button>

        <div className="volume-control">
          <button className="control-btn" onClick={toggleMute}>
            {isMuted ? <FaVolumeMute /> : <FaVolumeUp />}
          </button>
          <input
            type="range"
            min="0"
            max="100"
            value={volume}
            onChange={handleVolumeChange}
            className="volume-slider"
          />
          <span>{volume}%</span>
        </div>
      </div>
    </div>
  );
};

export default VideoPlayer;