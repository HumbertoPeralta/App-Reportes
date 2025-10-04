import { useRef, useState, useEffect } from "react";
import "../../styles/globalStyles.css";

const AudioPlayer = () => {
  const audioElement = useRef<HTMLAudioElement | null>(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);

  const handlePlay = () => audioElement.current?.play();
  const handlePause = () => audioElement.current?.pause();

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseFloat(e.target.value);
    setVolume(value);
    if (audioElement.current) audioElement.current.volume = value;
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseFloat(e.target.value);
    if (audioElement.current) {
      audioElement.current.currentTime = value;
      setCurrentTime(value);
    }
  };

  const formatTime = (time: number) => {
    if (isNaN(time)) return "00:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
  };

  useEffect(() => {
    const audio = audioElement.current;
    if (!audio) return;

    const updateTime = () => setCurrentTime(audio.currentTime);
    const setAudioData = () => setDuration(audio.duration);

    audio.addEventListener("timeupdate", updateTime);
    audio.addEventListener("loadedmetadata", setAudioData);

    return () => {
      audio.removeEventListener("timeupdate", updateTime);
      audio.removeEventListener("loadedmetadata", setAudioData);
    };
  }, []);

  return (
    <div className="audio-player">
      <div className="player-left">
        <button onClick={handlePlay}>
          <img src="./play.png" alt="Play" className="icon" />
        </button>
        <button onClick={handlePause}>
          <img src="./pause.png" alt="Pause" className="icon" />
        </button>
      </div>

      <div className="player-middle">
        <div className="song-title">SERPIENTE - JuniorH</div>
        <input
          className="progress"
          type="range"
          min={0}
          max={duration}
          value={currentTime}
          onChange={handleSeek}
          step="0.1"
        />
        <div className="time">
          {formatTime(currentTime)} / {formatTime(duration)}
        </div>
      </div>

      <div className="player-right">
        <img src="./volume.png" alt="Volume" className="volume-icon" />
        <input
          className="volume-slider"
          type="range"
          min={0}
          max={1}
          step={0.01}
          value={volume}
          onChange={handleVolumeChange}
        />
      </div>

      <audio ref={audioElement} src="/SERPIENTE-JuniorH.mp3" />
    </div>
  );
};

export default AudioPlayer;
