// src/app/components/Timer.tsx

'use client';

import { useState, useEffect, useRef } from 'react'; // 👈 useRef をインポート

type TimerProps = {
  initialTime: number;
  onComplete: () => void;
  isMuted: boolean; // 👈 isMuted を受け取る
};

export default function Timer({ initialTime, onComplete, isMuted }: TimerProps) { // 👈 isMuted を受け取る
  const [time, setTime] = useState(initialTime);
  const [isActive, setIsActive] = useState(false);

  // 👈 クリック音用の参照を作成
  const clickAudioRef = useRef<HTMLAudioElement | null>(null);

  // 👈 クリック音を読み込む
  useEffect(() => {
    clickAudioRef.current = new Audio('/sounds/click.mp3');
  }, []);


  useEffect(() => {
    setTime(initialTime);
    setIsActive(false);
  }, [initialTime]);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isActive && time > 0) {
      interval = setInterval(() => {
        setTime((prevTime) => prevTime - 1);
      }, 1000);
    } else if (isActive && time === 0) {
      setIsActive(false);
      onComplete();
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, time, onComplete]);


  const toggleTimer = () => {
    // 👈 ミュートでなければクリック音を鳴らす
    if (!isMuted) {
      clickAudioRef.current?.play();
    }
    setIsActive(!isActive);
  };

  const minutes = Math.floor(time / 60);
  const seconds = time % 60;

  return (
    <div className="text-center">
      <div className="text-9xl font-bold mb-10 text-white flex justify-center items-baseline">
        <span className="text-white">
          {String(minutes).padStart(2, '0')}
        </span>
        <span className="text-blue-400 text-7xl">
          :{String(seconds).padStart(2, '0')}
        </span>
      </div>
      <button
        onClick={toggleTimer}
        className="px-20 py-4 bg-white text-blue-600 text-3xl font-bold rounded-lg shadow-xl hover:bg-gray-100 transition-colors transform hover:scale-105 active:scale-100"
      >
        {isActive ? 'PAUSE' : 'START'}
      </button>
    </div>
  );
}