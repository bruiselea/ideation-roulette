import { useState, useRef, useEffect, useCallback } from 'react'
import { nouns, verbs } from './words'
import './App.css'

function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]
}

interface SlotProps {
  words: string[]
  finalWord: string
  isSpinning: boolean
  delay?: number
}

function Slot({ words, finalWord, isSpinning, delay = 0 }: SlotProps) {
  const [displayWord, setDisplayWord] = useState(finalWord)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    if (isSpinning) {
      let count = 0
      const maxCount = 20 + delay * 5
      intervalRef.current = setInterval(() => {
        setDisplayWord(pickRandom(words))
        count++
        if (count >= maxCount) {
          clearInterval(intervalRef.current!)
          setDisplayWord(finalWord)
        }
      }, 60)
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [isSpinning, finalWord, words, delay])

  return (
    <div className={`slot ${isSpinning ? 'spinning' : ''}`}>
      <span>{displayWord}</span>
    </div>
  )
}

export default function App() {
  const [noun, setNoun] = useState('？？？')
  const [verb, setVerb] = useState('？？？')
  const [isSpinning, setIsSpinning] = useState(false)
  const [hasSpun, setHasSpun] = useState(false)
  const isSpinningRef = useRef(false)

  const spin = useCallback(() => {
    if (isSpinningRef.current) return
    setNoun(pickRandom(nouns))
    setVerb(pickRandom(verbs))
    setIsSpinning(true)
    setHasSpun(true)
    isSpinningRef.current = true
    setTimeout(() => {
      setIsSpinning(false)
      isSpinningRef.current = false
    }, 2000)
  }, [])

  return (
    <div className="app">
      <h1 className="title">アイデアルーレット</h1>
      <p className="subtitle">2つの言葉を組み合わせてアイデアを発想しよう</p>

      <div className="roulette-area">
        <Slot words={nouns} finalWord={noun} isSpinning={isSpinning} delay={0} />
        <span className="particle">を</span>
        <Slot words={verbs} finalWord={verb} isSpinning={isSpinning} delay={2} />
      </div>

      <button className="spin-button" onClick={spin} disabled={isSpinning}>
        {isSpinning ? '回転中...' : hasSpun ? 'もう一回！' : 'ガチャ！'}
      </button>

      <div className={`result-hint ${hasSpun && !isSpinning ? 'visible' : ''}`}>
        <p>「<strong>{noun}を{verb}</strong>」サービスやプロダクトを考えてみよう！</p>
      </div>
    </div>
  )
}
