import { useState } from 'react'
import './ChristmasTree.css'

const ChristmasTree = ({ addScore }) => {
  const [selectedOrnament, setSelectedOrnament] = useState(null)
  const [showAnswer, setShowAnswer] = useState(false)

  const ornaments = [
    {
      level: 1,
      position: 'top',
      icon: '⭐',
      term: 'Алгоритм',
      question: 'Что такое алгоритм?',
      options: [
        'Пошаговый план действий для решения задачи',
        'Компьютерная программа',
        'Язык программирования',
        'Компьютерная игра'
      ],
      correct: 0,
      points: 10,
      explanation: 'Алгоритм - это четкая последовательность действий для решения задачи, как рецепт для приготовления печенья!'
    },
    {
      level: 2,
      position: 'left',
      icon: '🎯',
      term: 'Переменная',
      question: 'Для чего нужна переменная в программировании?',
      options: [
        'Для украшения кода',
        'Для хранения данных',
        'Для запуска программы',
        'Для остановки программы'
      ],
      correct: 1,
      points: 15,
      explanation: 'Переменная - это как коробка, в которой мы храним информацию. Например: имя = "Маша"'
    },
    {
      level: 2,
      position: 'right',
      icon: '🎁',
      term: 'Цикл',
      question: 'Что делает цикл в программе?',
      options: [
        'Останавливает программу',
        'Повторяет действия много раз',
        'Удаляет данные',
        'Создает красивый код'
      ],
      correct: 1,
      points: 15,
      explanation: 'Цикл повторяет действия нужное количество раз. Например, рисует 10 звездочек!'
    },
    {
      level: 3,
      position: 'left',
      icon: '🔔',
      term: 'Функция',
      question: 'Что такое функция?',
      options: [
        'Часть компьютера',
        'Набор команд с именем, который можно использовать много раз',
        'Тип переменной',
        'Ошибка в программе'
      ],
      correct: 1,
      points: 20,
      explanation: 'Функция - это набор команд, которому мы даем имя и можем использовать снова и снова!'
    },
    {
      level: 3,
      position: 'center',
      icon: '🎀',
      term: 'Условие',
      question: 'Что проверяет оператор IF (если)?',
      options: [
        'Скорость компьютера',
        'Правда ли утверждение, чтобы решить что делать',
        'Количество переменных',
        'Цвет экрана'
      ],
      correct: 1,
      points: 20,
      explanation: 'IF проверяет условие и выбирает, что делать. Например: ЕСЛИ холодно, ТОГДА надень шапку!'
    },
    {
      level: 3,
      position: 'right',
      icon: '💡',
      term: 'Баг',
      question: 'Что такое баг (bug)?',
      options: [
        'Насекомое в компьютере',
        'Ошибка в программе',
        'Новая функция',
        'Быстрая программа'
      ],
      correct: 1,
      points: 20,
      explanation: 'Баг - это ошибка в коде, из-за которой программа работает неправильно. Слово произошло от английского "жук"!'
    },
    {
      level: 4,
      position: 'left',
      icon: '🌟',
      term: 'Массив',
      question: 'Что такое массив?',
      options: [
        'Большая программа',
        'Список элементов под одним именем',
        'Тип цикла',
        'Вид ошибки'
      ],
      correct: 1,
      points: 25,
      explanation: 'Массив - это список из нескольких элементов. Например: подарки = ["мяч", "кукла", "книга"]'
    },
    {
      level: 4,
      position: 'right',
      icon: '❄️',
      term: 'Событие',
      question: 'Что такое событие в программировании?',
      options: [
        'Праздник',
        'Действие пользователя (клик, нажатие клавиши)',
        'Ошибка',
        'Конец программы'
      ],
      correct: 1,
      points: 25,
      explanation: 'Событие - это действие, на которое реагирует программа: клик мышки, нажатие кнопки, движение!'
    },
    {
      level: 5,
      position: 'center',
      icon: '🎄',
      term: 'Отладка',
      question: 'Что означает отладка (debugging)?',
      options: [
        'Написание нового кода',
        'Поиск и исправление ошибок',
        'Удаление программы',
        'Ускорение компьютера'
      ],
      correct: 1,
      points: 30,
      explanation: 'Отладка - это процесс поиска и исправления багов (ошибок) в программе!'
    }
  ]

  const handleOrnamentClick = (ornament) => {
    setSelectedOrnament(ornament)
  }

  const handleClose = () => {
    setSelectedOrnament(null)
    setShowAnswer(false)
  }

  const handleAnswer = (team) => {
    addScore(team, selectedOrnament.points)
    handleClose()
  }

  const getTreeRow = (level) => {
    return ornaments.filter(o => o.level === level)
  }

  return (
    <div className="christmas-tree-game">
      <h1>🎄 Алгоритмическая Елка</h1>
      <p className="subtitle">Собери все игрушки - узнай термины программирования!</p>

      <div className="tree">
        {/* Звезда */}
        <div className="tree-row level-1">
          {getTreeRow(1).map((ornament, index) => (
            <div
              key={index}
              className="ornament star"
              onClick={() => handleOrnamentClick(ornament)}
            >
              {ornament.icon}
            </div>
          ))}
        </div>

        {/* Уровень 2 */}
        <div className="tree-row level-2">
          {getTreeRow(2).map((ornament, index) => (
            <div
              key={index}
              className={`ornament ${ornament.position}`}
              onClick={() => handleOrnamentClick(ornament)}
            >
              {ornament.icon}
            </div>
          ))}
        </div>

        {/* Уровень 3 */}
        <div className="tree-row level-3">
          {getTreeRow(3).map((ornament, index) => (
            <div
              key={index}
              className={`ornament ${ornament.position}`}
              onClick={() => handleOrnamentClick(ornament)}
            >
              {ornament.icon}
            </div>
          ))}
        </div>

        {/* Уровень 4 */}
        <div className="tree-row level-4">
          {getTreeRow(4).map((ornament, index) => (
            <div
              key={index}
              className={`ornament ${ornament.position}`}
              onClick={() => handleOrnamentClick(ornament)}
            >
              {ornament.icon}
            </div>
          ))}
        </div>

        {/* Уровень 5 - основание */}
        <div className="tree-row level-5">
          {getTreeRow(5).map((ornament, index) => (
            <div
              key={index}
              className={`ornament ${ornament.position}`}
              onClick={() => handleOrnamentClick(ornament)}
            >
              {ornament.icon}
            </div>
          ))}
        </div>

        {/* Ствол */}
        <div className="tree-trunk">
          <div className="trunk"></div>
        </div>
      </div>

      {selectedOrnament && (
        <div className="ornament-modal" onClick={handleClose}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-icon">{selectedOrnament.icon}</div>
            <h2>{selectedOrnament.term}</h2>

            <div className="modal-question">
              {selectedOrnament.question}
            </div>

            <div className="modal-options">
              {selectedOrnament.options.map((option, index) => (
                <div
                  key={index}
                  className={`modal-option ${showAnswer && index === selectedOrnament.correct ? 'correct-option' : ''}`}
                >
                  {option}
                  {showAnswer && index === selectedOrnament.correct && ' ✓'}
                </div>
              ))}
            </div>

            {!showAnswer ? (
              <div className="modal-actions">
                <button className="show-answer-btn" onClick={() => setShowAnswer(true)}>
                  Показать ответ
                </button>
              </div>
            ) : (
              <>
                <div className="modal-explanation">
                  <strong>Объяснение:</strong>
                  <p>{selectedOrnament.explanation}</p>
                </div>

                <div className="modal-points">
                  Стоимость: {selectedOrnament.points} очков
                </div>

                <div className="modal-actions">
                  <button className="team-btn team1-btn" onClick={() => handleAnswer(1)}>
                    Команда 1
                  </button>
                  <button className="team-btn team2-btn" onClick={() => handleAnswer(2)}>
                    Команда 2
                  </button>
                  <button className="close-modal-btn" onClick={handleClose}>
                    Закрыть
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default ChristmasTree
