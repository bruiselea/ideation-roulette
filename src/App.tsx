import { useState, useRef, useEffect, useCallback } from 'react'
import { nouns, verbs, nounHints, verbHints } from './words'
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

interface HintTagsProps {
  word: string
  hints: Record<string, string[]>
  visible: boolean
}

function HintTags({ word, hints, visible }: HintTagsProps) {
  const tags = hints[word]
  if (!tags || tags.length === 0) return <div className="hint-tags empty" />
  return (
    <div className={`hint-tags ${visible ? 'visible' : ''}`}>
      {tags.map(tag => (
        <span key={tag} className="hint-tag">{tag}</span>
      ))}
    </div>
  )
}

export default function App() {
  const [noun, setNoun] = useState('？？？')
  const [verb, setVerb] = useState('？？？')
  const [isSpinning, setIsSpinning] = useState(false)
  const [hasSpun, setHasSpun] = useState(false)
  const [hintsVisible, setHintsVisible] = useState(false)
  const isSpinningRef = useRef(false)

  const spin = useCallback(() => {
    if (isSpinningRef.current) return
    setNoun(pickRandom(nouns))
    setVerb(pickRandom(verbs))
    setIsSpinning(true)
    setHasSpun(true)
    setHintsVisible(false)
    isSpinningRef.current = true
    setTimeout(() => {
      setIsSpinning(false)
      isSpinningRef.current = false
      setTimeout(() => setHintsVisible(true), 200)
    }, 2000)
  }, [])

  const showHints = hasSpun && !isSpinning

  return (
    <div className="app">
      <h1 className="title">アイデアルーレット</h1>
      <p className="subtitle">2つの言葉を組み合わせてアイデアを発想しよう</p>

      <div className="roulette-area">
        <div className="slot-column">
          <Slot words={nouns} finalWord={noun} isSpinning={isSpinning} delay={0} />
          <HintTags word={noun} hints={nounHints} visible={hintsVisible} />
        </div>
        <span className="particle">を</span>
        <div className="slot-column">
          <Slot words={verbs} finalWord={verb} isSpinning={isSpinning} delay={2} />
          <HintTags word={verb} hints={verbHints} visible={hintsVisible} />
        </div>
      </div>

      <button className="spin-button" onClick={spin} disabled={isSpinning}>
        {isSpinning ? '回転中...' : hasSpun ? 'もう一回！' : 'ガチャ！'}
      </button>

      <div className={`result-hint ${showHints ? 'visible' : ''}`}>
        <p>「<strong>{noun}を{verb}</strong>」サービスやプロダクトを考えてみよう！</p>
      </div>
    </div>
  )
}
