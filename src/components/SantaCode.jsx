import { useState } from 'react'
import './SantaCode.css'

const SantaCode = ({ addScore }) => {
  const [currentTask, setCurrentTask] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [showResult, setShowResult] = useState(false)

  const tasks = [
    {
      title: '🎅 Путь Деда Мороза',
      description: 'Дед Мороз должен доставить подарки в 5 домов. В каком порядке он должен их посетить, чтобы пройти кратчайший путь?',
      image: '🏠➡️🏡➡️🏘️➡️🏰➡️🏚️',
      question: 'Сколько домов посетит Дед Мороз?',
      options: ['3 дома', '5 домов', '4 дома', '6 домов'],
      correct: 1,
      points: 15,
      explanation: 'Дед Мороз посетит все 5 домов по порядку - это линейный алгоритм!'
    },
    {
      title: '❄️ Снежинки по кругу',
      description: 'Снегурочка создает снежинки в цикле. Если она создает по 3 снежинки за раз и повторяет это 4 раза, сколько всего снежинок получится?',
      image: '❄️❄️❄️ × 4',
      question: 'Сколько снежинок создаст Снегурочка?',
      options: ['7 снежинок', '10 снежинок', '12 снежинок', '15 снежинок'],
      correct: 2,
      points: 20,
      explanation: '3 × 4 = 12 снежинок. Это цикл с повторением!'
    },
    {
      title: '🎁 Сортировка подарков',
      description: 'Эльфы сортируют подарки: большие, средние и маленькие. У них есть 5 больших, 3 средних и 7 маленьких подарков.',
      image: '📦📦📦📦📦 🎁🎁🎁 🎀🎀🎀🎀🎀🎀🎀',
      question: 'Каких подарков больше всего?',
      options: ['Больших', 'Средних', 'Маленьких', 'Всех поровну'],
      correct: 2,
      points: 15,
      explanation: 'Маленьких подарков 7 - это больше всех! Алгоритм поиска максимума.'
    },
    {
      title: '🔔 Новогодняя елка',
      description: 'На елке должно быть 10 игрушек. Сейчас на ней 3 игрушки. Сколько еще нужно повесить?',
      image: '🎄 (🎯🎯🎯 + ??? = 🎯×10)',
      question: 'Сколько игрушек нужно добавить?',
      options: ['5 игрушек', '7 игрушек', '8 игрушек', '10 игрушек'],
      correct: 1,
      points: 10,
      explanation: '10 - 3 = 7 игрушек. Это операция вычитания!'
    },
    {
      title: '🦌 Олени и сани',
      description: 'У Деда Мороза 8 оленей. Они выстраиваются в линию парами (по 2). Сколько пар получится?',
      image: '🦌🦌 | 🦌🦌 | 🦌🦌 | 🦌🦌',
      question: 'Сколько пар оленей?',
      options: ['2 пары', '4 пары', '6 пар', '8 пар'],
      correct: 1,
      points: 15,
      explanation: '8 ÷ 2 = 4 пары. Это операция деления!'
    },
    {
      title: '⭐ Волшебная звезда',
      description: 'Звезда на елке мигает по паттерну: ВКЛ, ВЫКЛ, ВКЛ, ВЫКЛ. Что будет на 5-ом шаге?',
      image: '💡🌑💡🌑❓',
      question: 'Что будет на 5-ом шаге?',
      options: ['ВКЛ 💡', 'ВЫКЛ 🌑', 'Мигает', 'Сломалась'],
      correct: 0,
      points: 20,
      explanation: 'Паттерн повторяется: нечетные = ВКЛ, четные = ВЫКЛ. 5 - нечетное!'
    }
  ]

  const handleAnswerSelect = (index) => {
    if (!showResult) {
      setSelectedAnswer(index)
    }
  }

  const handleSubmit = () => {
    if (selectedAnswer !== null) {
      setShowResult(true)
      if (selectedAnswer === tasks[currentTask].correct) {
        // Правильный ответ - показываем кнопки для выбора команды
      }
    }
  }

  const handleAwardPoints = (team) => {
    addScore(team, tasks[currentTask].points)
    handleNext()
  }

  const handleNext = () => {
    setShowResult(false)
    setSelectedAnswer(null)
    if (currentTask < tasks.length - 1) {
      setCurrentTask(currentTask + 1)
    } else {
      setCurrentTask(0)
    }
  }

  const task = tasks[currentTask]
  const isCorrect = selectedAnswer === task.correct

  return (
    <div className="santa-code">
      <h1>🎅 Код Деда Мороза</h1>
      <p className="subtitle">Алгоритмические задачи и логические головоломки</p>

      <div className="progress-bar">
        {tasks.map((_, index) => (
          <div
            key={index}
            className={`progress-step ${index === currentTask ? 'active' : ''} ${index < currentTask ? 'completed' : ''}`}
            onClick={() => {
              setCurrentTask(index)
              setShowResult(false)
              setSelectedAnswer(null)
            }}
          >
            {index + 1}
          </div>
        ))}
      </div>

      <div className="task-card">
        <h2>{task.title}</h2>

        <div className="task-description">
          {task.description}
        </div>

        <div className="task-image">
          {task.image}
        </div>

        <h3 className="task-question">{task.question}</h3>

        <div className="options">
          {task.options.map((option, index) => (
            <div
              key={index}
              className={`option ${selectedAnswer === index ? 'selected' : ''} ${
                showResult
                  ? index === task.correct
                    ? 'correct'
                    : selectedAnswer === index
                    ? 'incorrect'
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
          <button className="submit-btn" onClick={handleSubmit}>
            Проверить ответ
          </button>
        )}

        {showResult && (
          <div className={`result-panel ${isCorrect ? 'correct-result' : 'incorrect-result'}`}>
            <div className="result-icon">
              {isCorrect ? '✅ Правильно!' : '❌ Неправильно'}
            </div>
            <div className="explanation">
              <strong>Объяснение:</strong> {task.explanation}
            </div>
            {isCorrect ? (
              <div className="award-buttons">
                <button className="team-award-btn team1" onClick={() => handleAwardPoints(1)}>
                  Команда 1 (+{task.points} очков)
                </button>
                <button className="team-award-btn team2" onClick={() => handleAwardPoints(2)}>
                  Команда 2 (+{task.points} очков)
                </button>
              </div>
            ) : (
              <button className="next-btn" onClick={handleNext}>
                Следующая задача
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default SantaCode
