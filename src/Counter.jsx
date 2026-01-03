import { useState, useEffect, useMemo, useCallback, useRef } from 'react'
import './Counter.css'

function Counter() {
  // useState - Managing multiple states
  const [count, setCount] = useState(() => {
    // Load saved value from localStorage on first render
    const savedCount = localStorage.getItem('counterValue')
    return savedCount ? parseInt(savedCount) : 0
  })
  const [step, setStep] = useState(1)
  const [history, setHistory] = useState([])
  const [isPaused, setIsPaused] = useState(false)
  const [previousCount, setPreviousCount] = useState(0)
  
  // useRef - Direct DOM access
  const inputRef = useRef(null)
  
  // useEffect - Save count to localStorage whenever it changes
  useEffect(() => {
    if (!isPaused) {
      localStorage.setItem('counterValue', count.toString())
    }
  }, [count, isPaused])
  
  // useEffect - Log when component mounts and unmounts
  useEffect(() => {
    console.log('✅ Component mounted!')
    return () => {
      console.log('❌ Component will unmount!')
    }
  }, [])
  
  // useCallback - Increment function
  const increment = useCallback(() => {
    setPreviousCount(count)
    const newCount = count + step
    setCount(newCount)
    setHistory(prev => [...prev, newCount].slice(-5))
  }, [count, step])
  
  // useCallback - Decrement function
  const decrement = useCallback(() => {
    setPreviousCount(count)
    const newCount = count - step
    setCount(newCount)
    setHistory(prev => [...prev, newCount].slice(-5))
  }, [count, step])
  
  // useCallback - Reset function
  const reset = useCallback(() => {
    setPreviousCount(count)
    setCount(0)
    setHistory([])
    localStorage.removeItem('counterValue')
  }, [count])
  
  // useCallback - Focus input field
  const focusInput = useCallback(() => {
    inputRef.current?.focus()
  }, [])
  
  // useCallback - Set custom value
  const setCustomValue = useCallback(() => {
    const value = parseInt(inputRef.current?.value || '0')
    if (!isNaN(value)) {
      setPreviousCount(count)
      setCount(value)
      setHistory(prev => [...prev, value].slice(-5))
      inputRef.current.value = ''
    }
  }, [count])
  
  // useMemo - Calculate count information (expensive operation)
  const countInfo = useMemo(() => {
    console.log('🔄 Computing count info...')
    return {
      isEven: count % 2 === 0,
      isPositive: count > 0,
      isNegative: count < 0,
      absoluteValue: Math.abs(count),
      squared: count * count,
      isPrime: isPrimeNumber(count)
    }
  }, [count])
  
  // useMemo - Calculate statistics from history
  const stats = useMemo(() => {
    if (history.length === 0) return null
    
    const sum = history.reduce((a, b) => a + b, 0)
    const average = sum / history.length
    const max = Math.max(...history)
    const min = Math.min(...history)
    
    return { sum, average: average.toFixed(2), max, min }
  }, [history])
  
  return (
    <div className="counter">
      <h1>Advanced Counter App</h1>
      
      {/* Main Count Display */}
      <div className="count-display">
        <p>Count: <span className="count-number">{count}</span></p>
        <p className="count-info">
          {countInfo.isEven ? '✓ Even' : '✗ Odd'} | 
          {countInfo.isPositive ? ' Positive' : countInfo.isNegative ? ' Negative' : ' Zero'}
          {countInfo.isPrime ? ' | 🌟 Prime!' : ''}
        </p>
        <p className="meta-info">
          Squared: {countInfo.squared} | Absolute: {countInfo.absoluteValue}
        </p>
      </div>
      
      {/* Step Control */}
      <div className="step-control">
        <label>Step Size: </label>
        <input 
          type="number" 
          value={step} 
          onChange={(e) => setStep(parseInt(e.target.value) || 1)}
          min="1"
          max="100"
        />
      </div>
      
      {/* Main Buttons */}
      <div className="button-group">
        <button className="btn btn-decrement" onClick={decrement}>
          Decrement (-{step})
        </button>
        <button className="btn btn-reset" onClick={reset}>
          Reset
        </button>
        <button className="btn btn-increment" onClick={increment}>
          Increment (+{step})
        </button>
      </div>
      
      {/* Custom Value Input - Demonstrates useRef */}
      <div className="custom-input">
        <input 
          ref={inputRef}
          type="number" 
          placeholder="Enter custom value"
          onKeyPress={(e) => e.key === 'Enter' && setCustomValue()}
        />
        <button className="btn btn-set" onClick={setCustomValue}>
          Set Value
        </button>
        <button className="btn btn-focus" onClick={focusInput}>
          Focus Input
        </button>
      </div>
      
      {/* Pause Toggle */}
      <div className="pause-control">
        <label>
          <input 
            type="checkbox" 
            checked={isPaused}
            onChange={(e) => setIsPaused(e.target.checked)}
          />
          Pause Auto-Save
        </label>
      </div>
      
      {/* History Display */}
      {history.length > 0 && (
        <div className="history">
          <h3>Recent History (Last 5)</h3>
          <div className="history-items">
            {history.map((item, index) => (
              <span key={index} className="history-item">{item}</span>
            ))}
          </div>
        </div>
      )}
      
      {/* Statistics - Demonstrates useMemo */}
      {stats && (
        <div className="stats">
          <h3>Statistics</h3>
          <p>Sum: {stats.sum} | Average: {stats.average}</p>
          <p>Max: {stats.max} | Min: {stats.min}</p>
        </div>
      )}
      
      {/* Debug Info */}
      <div className="debug-info">
        <p>Previous count: {previousCount}</p>
        <p>Auto-save: {isPaused ? '❌ Paused' : '✓ Active'}</p>
      </div>
    </div>
  )
}

// Helper function for prime number check
function isPrimeNumber(num) {
  if (num < 2) return false
  if (num === 2) return true
  if (num % 2 === 0) return false
  
  for (let i = 3; i <= Math.sqrt(num); i += 2) {
    if (num % i === 0) return false
  }
  return true
}

export default Counter