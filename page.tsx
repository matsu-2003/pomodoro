// src/app/page.tsx

'use client';

import { useState, useRef, useEffect } from 'react'; // 👈 useRef と useEffect をインポート
import Image from 'next/image';
import Timer from './components/Timer';

const TIME_SETTINGS = {
  pomodoro: 25 * 60,
  shortBreak: 5 * 60,
};

type Mode = 'pomodoro' | 'shortBreak';

type Fish = {
  id: number;
  imageUrl: string;
  style: {
    left: string;
    top: string;
    width: string;
    height: string;
    animation: string;
  };
};

const FISH_IMAGES = [
  '/images/fish1.png',
  '/images/fish2.png',
  '/images/clownfish.png',
];

export default function Home() {
  const [fishes, setFishes] = useState<Fish[]>([]);
  const [mode, setMode] = useState<Mode>('pomodoro');
  const [isMuted, setIsMuted] = useState(false); // 👈 ミュート状態を管理

  // 👈 音声ファイルを制御するための参照を作成
  const audioRef = useRef<HTMLAudioElement | null>(null);
  
  // 👈 ブラウザで実行される最初のタイミングで音声ファイルを読み込む
  useEffect(() => {
    audioRef.current = new Audio('/sounds/complete.mp3');
  }, []);


  // タイマー完了時の処理
  const handleTimerComplete = () => {
    // 👈 ミュートでなければ音を鳴らす
    if (!isMuted) {
      audioRef.current?.play();
    }

    if (mode === 'pomodoro') {
      addFish();
      setMode('shortBreak');
    } else {
      setMode('pomodoro');
    }
  };
  
  const addFish = () => {
    const randomFishImage = FISH_IMAGES[Math.floor(Math.random() * FISH_IMAGES.length)];
    const newFish: Fish = {
      id: Date.now(),
      imageUrl: randomFishImage,
      style: {
        left: `${Math.random() * 90}%`,
        top: `${Math.random() * 80 + 10}%`,
        width: `${80 + Math.random() * 50}px`,
        height: `${80 + Math.random() * 50}px`,
        animation: `swim ${10 + Math.random() * 15}s linear infinite ${Math.random() > 0.5 ? 'alternate' : 'alternate-reverse'}`,
      },
    };
    setFishes((prevFishes) => [...prevFishes, newFish]);
  };

  return (
    <main className="flex flex-col items-center min-h-screen text-slate-800 relative pt-20">
      
      {/* 👈 ミュートボタンを追加 */}
      <div className="absolute top-5 right-5 z-20">
        <button 
          onClick={() => setIsMuted(!isMuted)} 
          className="text-3xl bg-white/20 p-2 rounded-full shadow-md backdrop-blur-sm"
        >
           {isMuted ? '🔇' : '🔊'}
        </button>
      </div>

      <Image
        src="/images/ocean-bg.jpg"
        alt="Ocean background"
        fill
        style={{ objectFit: 'cover' }}
        className="-z-10"
      />
      
      <div className="absolute inset-0 w-full h-full overflow-hidden z-0">
        {fishes.map((fish) => (
          <Image
            key={fish.id}
            src={fish.imageUrl}
            alt="fish"
            width={parseInt(fish.style.width.replace('px', ''))}
            height={parseInt(fish.style.height.replace('px', ''))}
            className="absolute object-contain"
            style={fish.style}
          />
        ))}
      </div>

      <div className="relative z-10 p-8 bg-white/10 backdrop-blur-md rounded-2xl shadow-2xl border border-white/20 w-full max-w-lg">
        
        <h2 className="text-3xl font-bold text-center text-white mb-6">
          {mode === 'pomodoro' ? 'Focus' : 'Break'}
        </h2>
        
        <Timer
          initialTime={TIME_SETTINGS[mode]}
          onComplete={handleTimerComplete}
          isMuted={isMuted}
        />
      </div>
    </main>
  );
}