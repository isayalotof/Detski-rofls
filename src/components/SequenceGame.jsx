import { useState } from 'react'
import './SequenceGame.css'

const SequenceGame = ({ addScore }) => {
  const [currentSequence, setCurrentSequence] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [showResult, setShowResult] = useState(false)

  const sequences = [
    {
      title: '🎄 Елочки растут',
      description: 'Найди следующую елочку в последовательности!',
      pattern: ['🌱', '🎄', '🎄🎄', '🎄🎄🎄', '❓'],
      question: 'Что будет вместо ❓?',
      options: ['🎄', '🎄🎄🎄', '🎄🎄🎄🎄', '🌱'],
      correct: 2,
      points: 15,
      explanation: 'Каждый раз добавляется одна елочка. После трех будет четыре!'
    },
    {
      title: '⭐ Звезды мигают',
      description: 'Паттерн повторяется - найди что дальше!',
      pattern: ['⭐', '🌟', '⭐', '🌟', '❓'],
      question: 'Какая звезда следующая?',
      options: ['⭐', '🌟', '✨', '💫'],
      correct: 0,
      points: 10,
      explanation: 'Паттерн повторяется: ⭐🌟⭐🌟... Следующая - ⭐'
    },
    {
      title: '🎁 Подарки удваиваются',
      description: 'Количество подарков растет - как именно?',
      pattern: ['🎁', '🎁🎁', '🎁🎁🎁🎁', '❓'],
      question: 'Сколько подарков будет дальше?',
      options: ['🎁🎁🎁', '🎁🎁🎁🎁🎁', '🎁🎁🎁🎁🎁🎁🎁🎁', '🎁'],
      correct: 2,
      points: 20,
      explanation: 'Количество удваивается: 1, 2, 4, 8! Это как степени двойки.'
    },
    {
      title: '❄️ Снежинки и звезды',
      description: 'Два паттерна чередуются!',
      pattern: ['❄️', '⭐⭐', '❄️❄️', '⭐⭐⭐⭐', '❓'],
      question: 'Что будет следующим?',
      options: ['❄️❄️❄️', '⭐⭐⭐⭐⭐', '❄️❄️❄️❄️', '⭐⭐'],
      correct: 2,
      points: 25,
      explanation: 'Снежинки и звезды чередуются, и каждый раз удваиваются! После 4 звезд будет 4 снежинки.'
    },
    {
      title: '🔔 Колокольчики звонят',
      description: 'Найди математический паттерн!',
      pattern: ['🔔', '🔔🔔🔔', '🔔🔔🔔🔔🔔', '🔔🔔🔔🔔🔔🔔🔔', '❓'],
      question: 'Сколько колокольчиков дальше?',
      options: ['🔔🔔🔔🔔🔔🔔🔔🔔', '🔔🔔🔔🔔🔔🔔🔔🔔🔔', '🔔×10', '🔔×9'],
      correct: 3,
      points: 30,
      explanation: 'Нечетные числа: 1, 3, 5, 7, 9! Следующее нечетное число - 9.'
    },
    {
      title: '🎯 Цветной код',
      description: 'Игрушки следуют паттерну RGB (красный-зеленый-синий)',
      pattern: ['🔴', '🟢', '🔵', '🔴', '🟢', '❓'],
      question: 'Какой цвет следующий?',
      options: ['🔴', '🟢', '🔵', '🟡'],
      correct: 2,
      points: 15,
      explanation: 'Паттерн RGB повторяется как в программировании: красный, зеленый, синий!'
    },
    {
      title: '🎄 Числовая елка',
      description: 'Числа Фибоначчи - каждое следующее это сумма двух предыдущих',
      pattern: ['1🎄', '1🎄', '2🎄', '3🎄', '5🎄', '❓'],
      question: 'Сколько елочек дальше?',
      options: ['6🎄', '7🎄', '8🎄', '9🎄'],
      correct: 2,
      points: 35,
      explanation: 'Последовательность Фибоначчи: 3+5=8! Это известная последовательность в математике и программировании.'
    }
  ]

  const handleAnswerSelect = (index) => {
    if (!showResult) {
      setSelectedAnswer(index)
    }
  }

  const handleCheck = () => {
    if (selectedAnswer !== null) {
      setShowResult(true)
    }
  }

  const handleAwardPoints = (team) => {
    addScore(team, sequences[currentSequence].points)
    handleNext()
  }

  const handleNext = () => {
    setShowResult(false)
    setSelectedAnswer(null)
    if (currentSequence < sequences.length - 1) {
      setCurrentSequence(currentSequence + 1)
    } else {
      setCurrentSequence(0)
    }
  }

  const sequence = sequences[currentSequence]
  const isCorrect = selectedAnswer === sequence.correct

  return (
    <div className="sequence-game">
      <h1>❄️ Новогодние Последовательности</h1>
      <p className="subtitle">Найди закономерность в алгоритмах!</p>

      <div className="sequence-navigation">
        {sequences.map((_, index) => (
          <div
            key={index}
            className={`sequence-dot ${index === currentSequence ? 'active-dot' : ''}`}
            onClick={() => {
              setCurrentSequence(index)
              setShowResult(false)
              setSelectedAnswer(null)
            }}
          >
            {index + 1}
          </div>
        ))}
      </div>

      <div className="sequence-card">
        <h2>{sequence.title}</h2>
        <p className="sequence-description">{sequence.description}</p>

        <div className="pattern-display">
          {sequence.pattern.map((item, index) => (
            <div key={index} className={`pattern-item ${item === '❓' ? 'mystery' : ''}`}>
              {item}
            </div>
          ))}
        </div>

        <h3 className="sequence-question">{sequence.question}</h3>

        <div className="sequence-options">
          {sequence.options.map((option, index) => (
            <div
              key={index}
              className={`sequence-option ${selectedAnswer === index ? 'selected-seq' : ''} ${
                showResult
                  ? index === sequence.correct
                    ? 'correct-seq'
                    : selectedAnswer === index
                    ? 'incorrect-seq'
                    : ''
                  : ''
              }`}
              onClick={() => handleAnswerSelect(index)}
            >
              {option}
            </div>
          ))}
        </div>

        {!showResult && selectedAnswer !== null && (
          <button className="check-button" onClick={handleCheck}>
            Проверить ответ
          </button>
        )}

        {showResult && (
          <div className={`result-box ${isCorrect ? 'correct-box' : 'incorrect-box'}`}>
            <div className="result-header">
              {isCorrect ? '✅ Отлично! Правильно!' : '❌ Не совсем'}
            </div>

            <div className="result-explanation">
              <strong>Объяснение:</strong>
              <p>{sequence.explanation}</p>
            </div>

            {isCorrect ? (
              <div className="award-section">
                <p className="award-text">Какая команда ответила правильно?</p>
                <div className="award-buttons-seq">
                  <button className="award-btn-seq team1-seq" onClick={() => handleAwardPoints(1)}>
                    Команда 1 (+{sequence.points})
                  </button>
                  <button className="award-btn-seq team2-seq" onClick={() => handleAwardPoints(2)}>
                    Команда 2 (+{sequence.points})
                  </button>
                </div>
              </div>
            ) : (
              <button className="next-sequence-btn" onClick={handleNext}>
                Следующая последовательность →
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default SequenceGame
