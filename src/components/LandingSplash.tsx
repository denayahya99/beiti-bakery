'use client';

import Image from 'next/image';
import { ReactNode, useEffect, useState } from 'react';

import { PageReadyContext } from '@/context/PageReadyContext';

const SPLASH_DURATION_MS = 2000;
const FADE_DURATION_MS = 500;

export default function LandingSplash({ children }: { children: ReactNode }) {
  const [showSplash, setShowSplash] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);
  const [ready, setReady] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    document.body.style.overflow = 'hidden';

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) return 100;
        return prev + 2;
      });
    }, 40);

    const fadeTimer = setTimeout(() => setFadeOut(true), SPLASH_DURATION_MS);
    const readyTimer = setTimeout(() => {
      setShowSplash(false);
      setReady(true);
      document.body.style.overflow = '';
      clearInterval(progressInterval);
      setProgress(100);
    }, SPLASH_DURATION_MS + FADE_DURATION_MS);

    return () => {
      clearInterval(progressInterval);
      clearTimeout(fadeTimer);
      clearTimeout(readyTimer);
      document.body.style.overflow = '';
    };
  }, []);

  return (
    <PageReadyContext.Provider value={ready}>
      {showSplash && (
        <div
          className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#FFF9F1] transition-opacity duration-500 ${
            fadeOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
          aria-hidden={fadeOut}
        >
          <div className="flex flex-col items-center px-6 text-center landing-fade-in w-full max-w-sm">
            <div className="landing-logo-pop mb-5">
              <Image
                src="/images/logo-house.png"
                alt="بيتي بيكري"
                width={80}
                height={80}
                className="w-16 h-16 sm:w-20 sm:h-20 object-contain"
                priority
              />
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold text-primary mb-1">بيتي بيكري</h1>
            <p className="text-muted text-sm sm:text-base mb-8">مخبوز بحب</p>

            <div className="w-full max-w-[220px]">
              <div className="h-1.5 w-full rounded-full bg-border overflow-hidden">
                <div
                  className="h-full rounded-full bg-secondary transition-all duration-300 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="text-xs text-muted mt-3">من بيتنا لبيتك... بكل حب</p>
            </div>
          </div>
        </div>
      )}

      <div
        className={`transition-opacity duration-500 ${
          ready ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        {children}
      </div>
    </PageReadyContext.Provider>
  );
}
