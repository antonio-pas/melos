import { useState } from 'react'
import confetti from 'canvas-confetti'
import { Heart } from 'lucide-react'
export default function() {
  const [state, setState] = useState<'accept'|'reject'|'neither'>('neither')
  const hooray = () => {
    confetti({
      particleCount: 120,
      spread: 100,
      origin: { y: 0.8 },
        shapes: ['star']
    })
    confetti({
      particleCount: 80,
      spread: 100,
      origin: { y: 0.6 },
        shapes: ['circle']
    })
    confetti({
      particleCount: 80,
      spread: 400,
      origin: { y: 0.6 },
    })
    setTimeout(() => {
    confetti({
      particleCount: 120,
      spread: 100,
      origin: { y: 0.8 },
        shapes: ['star']
    })
    confetti({
      particleCount: 80,
      spread: 100,
      origin: { y: 0.6 },
        shapes: ['circle']
    })
    confetti({
      particleCount: 80,
      spread: 400,
      origin: { y: 0.6 },
    })
    }, 1000)
  }
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="absolute inset-0 bg-white -z-10 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <svg width="100%" height="100%">
            <pattern id="notebook-lines" x="0" y="0" width="100%" height="24" patternUnits="userSpaceOnUse">
              <line x1="0" y1="23" x2="100%" y2="23" stroke="currentColor" strokeWidth="1" className="text-blue-500 dark:text-blue-400" />
            </pattern>
            <rect width="100%" height="100%" fill="url(#notebook-lines)" />
          </svg>
        </div>
      </div>
      <div className="p-16 flex flex-col bg-white items-center gap-12 shadow shajdow-lg">
        <img className="size-40" src="/abc.gif" />
        {state == 'neither' && <>
          <h1 className="flex gap-2 items-center font-bold text-4xl text-rose-700"><Heart fill="currentColor" />will you be my girlfriend, Kat? <Heart fill="currentColor" /></h1>
          <div className="flex flex-col sm:flex-row gap-12">
            <button onClick={() => setState('accept')} className="bg-green-500 text-xl transition hover:brightness-[0.9] text-white px-4 py-2 rounded-md shadow">yes!!</button>
            <button onClick={() => setState('reject')} className="bg-red-500    text-xl transition hover:brightness-[0.9] text-white px-4 py-2 rounded-md shadow">no</button>
          </div>
        </>}
        {state == 'accept' && <>
          <h1 className="flex gap-2 items-center font-bold text-4xl text-rose-700"><Heart fill="currentColor" />hooray!! <Heart fill="currentColor" /></h1>
          <div className="flex flex-col sm:flex-row gap-12">
            <button onClick={() => hooray()} className="bg-green-500 text-xl transition hover:brightness-[0.9] text-white px-4 py-2 rounded-md shadow">🎉</button>
          </div>
        </>}
        {state == 'reject' && <>
          <h1 className="flex gap-2 items-center font-bold text-4xl text-rose-700"><Heart fill="currentColor" />ok, no worries<Heart fill="currentColor" /></h1>
          <div className="flex flex-col sm:flex-row gap-12">
            <button onClick={() => setState('neither')} className="bg-red-500 text-xl transition hover:brightness-[0.9] text-white px-4 py-2 rounded-md shadow">i changed my mind...</button>
          </div>
        </>}
      </div>
    </div>
  )
}
