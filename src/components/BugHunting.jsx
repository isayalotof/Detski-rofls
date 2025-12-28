import { useState } from 'react'
import './BugHunting.css'

const BugHunting = ({ addScore }) => {
  const [currentBug, setCurrentBug] = useState(0)
  const [selectedBug, setSelectedBug] = useState(null)
  const [foundBugs, setFoundBugs] = useState([])

  const bugs = [
    {
      title: '🎄 Новогодняя открытка',
      description: 'Найди ошибку в коде новогодней открытки!',
      code: `function поздравление() {
  print("С Новым Годом!)
  print("🎄🎅❄️")
}`,
      bugs: [
        { line: 2, position: 'всей строке', error: 'Не хватает закрывающей кавычки "' },
      ],
      correctLine: 2,
      points: 15,
      explanation: 'В строке не хватает закрывающей кавычки " в конце. Правильно: print("С Новым Годом!")'
    },
    {
      title: '❄️ Счетчик снежинок',
      description: 'В этом коде что-то не так со счетом снежинок!',
      code: `снежинки = 0
for i in range(5):
  снежинки = снежинки - 1
print(снежинки)`,
      bugs: [
        { line: 3, position: 'операторе', error: 'Должен быть +, а не -' },
      ],
      correctLine: 3,
      points: 20,
      explanation: 'Вместо вычитания должно быть сложение: снежинки = снежинки + 1. Иначе снежинок становится меньше!'
    },
    {
      title: '🎁 Подарки от Деда Мороза',
      description: 'Дед Мороз не может раздать подарки! Найди ошибку!',
      code: `if подарков > 0:
    раздать_подарки()
  else:
    print("Подарки закончились")`,
      bugs: [
        { line: 3, position: 'отступе', error: 'Неправильный отступ у else' },
      ],
      correctLine: 3,
      points: 20,
      explanation: 'Слово else должно быть на одном уровне с if, без лишних пробелов!'
    },
    {
      title: '🔔 Звонок колокольчика',
      description: 'Колокольчик должен звонить 3 раза, но что-то не так!',
      code: `for i in range(3)
  print("Динь-динь! 🔔")
  i = i + 1`,
      bugs: [
        { line: 1, position: 'конце строки', error: 'Не хватает двоеточия :' },
      ],
      correctLine: 1,
      points: 15,
      explanation: 'После for нужно поставить двоеточие :  Правильно: for i in range(3):'
    },
    {
      title: '🎅 Возраст Деда Мороза',
      description: 'Проверка возраста работает неправильно!',
      code: `возраст = "100"
if возраст > 50:
  print("Очень мудрый!")
else:
  print("Молодой!")`,
      bugs: [
        { line: 1, position: 'типе данных', error: '100 должно быть числом, а не текстом' },
      ],
      correctLine: 1,
      points: 25,
      explanation: 'Число в кавычках - это текст, а не число! Правильно: возраст = 100 (без кавычек)'
    },
    {
      title: '🎄 Украшение елки',
      description: 'Функция украшения елки не работает!',
      code: `def украсить_елку():
  print("Вешаем гирлянду 💡")
  print("Вешаем шары 🎯")

украситьЕлку()`,
      bugs: [
        { line: 5, position: 'названии функции', error: 'Неправильное имя функции' },
      ],
      correctLine: 5,
      points: 20,
      explanation: 'Имя функции при вызове должно точно совпадать: украсить_елку(), а не украситьЕлку()'
    }
  ]

  const handleLineClick = (lineNumber) => {
    const bug = bugs[currentBug]

    if (lineNumber === bug.correctLine) {
      // Правильно найден баг!
      setSelectedBug(lineNumber)
      if (!foundBugs.includes(currentBug)) {
        setFoundBugs([...foundBugs, currentBug])
      }
    } else {
      // Неправильно
      setSelectedBug(lineNumber)
      setTimeout(() => setSelectedBug(null), 1000)
    }
  }

  const handleAwardPoints = (team) => {
    addScore(team, bugs[currentBug].points)
    handleNext()
  }

  const handleNext = () => {
    setSelectedBug(null)
    if (currentBug < bugs.length - 1) {
      setCurrentBug(currentBug + 1)
    } else {
      setCurrentBug(0)
      setFoundBugs([])
    }
  }

  const bug = bugs[currentBug]
  const codeLines = bug.code.split('\n')
  const isSolved = foundBugs.includes(currentBug)

  return (
    <div className="bug-hunting">
      <h1>🐛 Новогодний Баг-Хантинг</h1>
      <p className="subtitle">Найди ошибки в коде!</p>

      <div className="bug-progress">
        Найдено багов: {foundBugs.length} из {bugs.length}
      </div>

      <div className="bug-selector">
        {bugs.map((_, index) => (
          <div
            key={index}
            className={`bug-number ${index === currentBug ? 'active' : ''} ${foundBugs.includes(index) ? 'found' : ''}`}
            onClick={() => {
              setCurrentBug(index)
              setSelectedBug(null)
            }}
          >
            {foundBugs.includes(index) ? '✓' : index + 1}
          </div>
        ))}
      </div>

      <div className="bug-card">
        <h2>{bug.title}</h2>
        <p className="bug-description">{bug.description}</p>

        <div className="code-container">
          {codeLines.map((line, index) => {
            const lineNumber = index + 1
            const isCorrectLine = lineNumber === bug.correctLine
            const isSelected = selectedBug === lineNumber

            return (
              <div
                key={index}
                className={`code-line ${isSelected && isCorrectLine ? 'correct-line' : ''} ${
                  isSelected && !isCorrectLine ? 'wrong-line' : ''
                } ${isSolved && isCorrectLine ? 'solved-line' : ''}`}
                onClick={() => !isSolved && handleLineClick(lineNumber)}
              >
                <span className="line-number">{lineNumber}</span>
                <span className="line-code">{line}</span>
                {isSolved && isCorrectLine && <span className="bug-marker">🐛</span>}
              </div>
            )
          })}
        </div>

        {!isSolved && selectedBug === bug.correctLine && (
          <div className="bug-found">
            <div className="success-message">
              <h3>🎉 Баг найден!</h3>
              <div className="bug-info">
                <p><strong>Где ошибка:</strong> Строка {bug.correctLine}, {bug.bugs[0].position}</p>
                <p><strong>Что не так:</strong> {bug.bugs[0].error}</p>
                <p><strong>Объяснение:</strong> {bug.explanation}</p>
              </div>

              <div className="award-buttons">
                <button className="team-award-btn team1" onClick={() => handleAwardPoints(1)}>
                  Команда 1 (+{bug.points} очков)
                </button>
                <button className="team-award-btn team2" onClick={() => handleAwardPoints(2)}>
                  Команда 2 (+{bug.points} очков)
                </button>
              </div>
            </div>
          </div>
        )}

        {isSolved && (
          <div className="already-solved">
            <p>✅ Этот баг уже найден!</p>
            <button className="next-btn" onClick={handleNext}>
              Следующий баг →
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default BugHunting
