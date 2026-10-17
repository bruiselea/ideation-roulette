import { useState, useRef, useEffect, useCallback } from 'react'
import { nouns, verbs, nounHints, verbHints } from './words'
import { englishWords, englishPrompt } from './words.en'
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
    if (!isSpinning) {
      setDisplayWord(finalWord)
    } else {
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

type Language = 'ja' | 'en'

function readLanguage(): Language {
  return new URLSearchParams(window.location.search).get('lang') === 'en' ? 'en' : 'ja'
}

const copy = {
  ja: {
    title: 'アイデアルーレット',
    subtitle: '2つの言葉を組み合わせてアイデアを発想しよう',
    spin: 'ガチャ！', again: 'もう一回！', spinning: '回転中...',
    placeholder: '？？？', language: '言語 / Language',
  },
  en: {
    title: 'Ideation Roulette',
    subtitle: 'Combine two words. Spark a new idea.',
    spin: 'Spin!', again: 'Spin again!', spinning: 'Spinning...',
    placeholder: '???', language: 'Language / 言語',
  },
}

export default function App() {
  const [language, setLanguage] = useState<Language>(readLanguage)
  const [nounIndex, setNounIndex] = useState<number | null>(null)
  const [verbIndex, setVerbIndex] = useState<number | null>(null)
  const [isSpinning, setIsSpinning] = useState(false)
  const [hintsVisible, setHintsVisible] = useState(false)
  const isSpinningRef = useRef(false)
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])
  const text = copy[language]
  const words = language === 'en' ? englishWords : { nouns, verbs, nounHints, verbHints }
  const noun = nounIndex === null ? text.placeholder : words.nouns[nounIndex]
  const verb = verbIndex === null ? text.placeholder : words.verbs[verbIndex]
  const hasSpun = nounIndex !== null && verbIndex !== null

  useEffect(() => {
    document.documentElement.lang = language
    document.title = text.title
  }, [language, text.title])

  useEffect(() => {
    const onPopState = () => setLanguage(readLanguage())
    window.addEventListener('popstate', onPopState)
    return () => {
      window.removeEventListener('popstate', onPopState)
      timers.current.forEach(clearTimeout)
    }
  }, [])

  const changeLanguage = (next: Language) => {
    if (isSpinningRef.current || next === language) return
    const url = new URL(window.location.href)
    if (next === 'en') url.searchParams.set('lang', 'en')
    else url.searchParams.delete('lang')
    window.history.pushState(null, '', url)
    setLanguage(next)
  }

  const spin = useCallback(() => {
    if (isSpinningRef.current) return
    timers.current.forEach(clearTimeout)
    setNounIndex(Math.floor(Math.random() * nouns.length))
    setVerbIndex(Math.floor(Math.random() * verbs.length))
    setIsSpinning(true)
    setHintsVisible(false)
    isSpinningRef.current = true
    timers.current = [setTimeout(() => {
      setIsSpinning(false)
      isSpinningRef.current = false
      timers.current.push(setTimeout(() => setHintsVisible(true), 200))
    }, 2000)]
  }, [])

  const showHints = hasSpun && !isSpinning
  const nounColumn = (
    <div className="slot-column" key="noun">
      <Slot words={words.nouns} finalWord={noun} isSpinning={isSpinning} delay={language === 'en' ? 2 : 0} />
      <HintTags word={noun} hints={words.nounHints} visible={hintsVisible} />
    </div>
  )
  const verbColumn = (
    <div className="slot-column" key="verb">
      <Slot words={words.verbs} finalWord={verb} isSpinning={isSpinning} delay={language === 'en' ? 0 : 2} />
      <HintTags word={verb} hints={words.verbHints} visible={hintsVisible} />
    </div>
  )

  return (
    <div className="app">
      <nav className="language-switch" aria-label={text.language}>
        <button type="button" lang="ja" aria-pressed={language === 'ja'} disabled={isSpinning} onClick={() => changeLanguage('ja')}>日本語</button>
        <button type="button" lang="en" aria-pressed={language === 'en'} disabled={isSpinning} onClick={() => changeLanguage('en')}>English</button>
      </nav>
      <h1 className="title">{text.title}</h1>
      <p className="subtitle">{text.subtitle}</p>

      <div className="roulette-area">
        {language === 'en' ? verbColumn : nounColumn}
        <span className="particle" aria-hidden="true">{language === 'en' ? '+' : 'を'}</span>
        {language === 'en' ? nounColumn : verbColumn}
      </div>

      <button className="spin-button" onClick={spin} disabled={isSpinning}>
        {isSpinning ? text.spinning : hasSpun ? text.again : text.spin}
      </button>

      <div className={`result-hint ${showHints ? 'visible' : ''}`} aria-live="polite" aria-atomic="true">
        {showHints && (language === 'en' ? (
          <p>Imagine a service or product that could <strong>{englishPrompt(nounIndex!, verbIndex!).replace(/^./, c => c.toLowerCase())}</strong>.</p>
        ) : (
          <p>「<strong>{noun}を{verb}</strong>」サービスやプロダクトを考えてみよう！</p>
        ))}
      </div>
    </div>
  )
}
