import { useState } from 'react'
import './MinecraftQuest.css'

const MinecraftQuest = () => {
  const [currentLevel, setCurrentLevel] = useState(0)
  const [inventory, setInventory] = useState([])
  const [userCode, setUserCode] = useState('')
  const [showResult, setShowResult] = useState(null)
  const [attempts, setAttempts] = useState(0)

  const levels = [
    {
      id: 0,
      title: 'Крафт верстака',
      scene: '🌳',
      description: 'Стив срубил дерево и получил доски. Помоги ему скрафтить верстак!',
      task: 'Напиши псевдокод: если досок >= 4, то создать верстак',
      hint: 'Используй: ЕСЛИ, ТО, досок, верстак',
      keywords: ['если', 'доск', '4', 'верстак'],
      minWords: 3,
      reward: '🔨 Верстак',
      example: 'Пример: ЕСЛИ досок >= 4 ТО создать верстак'
    },
    {
      id: 1,
      title: 'Добыча камня',
      scene: '⛏️',
      description: 'Нужно добыть 64 блока камня для постройки дома.',
      task: 'Напиши цикл который повторит добычу камня 64 раза',
      hint: 'Используй: ПОВТОРИТЬ, РАЗ, добыть, камень',
      keywords: ['повторить', '64', 'камень'],
      minWords: 3,
      reward: '⛏️ Железная кирка',
      example: 'Пример: ПОВТОРИТЬ 64 РАЗА добыть камень'
    },
    {
      id: 2,
      title: 'Поиск алмазов',
      scene: '💎',
      description: 'Стив копает на уровне Y=12. Нужно проверять каждый блок.',
      task: 'Напиши псевдокод: пока не найден алмаз, продолжай копать',
      hint: 'Используй: ПОКА, НЕ, найден, алмаз, копать',
      keywords: ['пока', 'алмаз', 'копать'],
      minWords: 3,
      reward: '💎 Алмаз x3',
      example: 'Пример: ПОКА НЕ найден алмаз копать дальше'
    },
    {
      id: 3,
      title: 'Крафт инструментов',
      scene: '🔧',
      description: 'У Стива есть алмазы. Нужно скрафтить лучший инструмент.',
      task: 'Напиши условие: если есть алмазы, крафтить алмазную кирку, иначе железную',
      hint: 'Используй: ЕСЛИ, ИНАЧЕ, алмазы, кирка',
      keywords: ['если', 'алмаз', 'иначе', 'кирка'],
      minWords: 4,
      reward: '💠 Алмазная кирка',
      example: 'Пример: ЕСЛИ есть алмазы ТО алмазная кирка ИНАЧЕ железная кирка'
    },
    {
      id: 4,
      title: 'Сбор ресурсов',
      scene: '📦',
      description: 'Создай список нужных ресурсов для похода в Нижний мир.',
      task: 'Напиши массив из 4 предметов: обсидиан, еда, зелья, броня',
      hint: 'Используй: список, обсидиан, еда, зелья, броня',
      keywords: ['обсидиан', 'еда', 'зелья', 'броня'],
      minWords: 4,
      reward: '🎒 Полный рюкзак',
      example: 'Пример: список = [обсидиан, еда, зелья, броня]'
    },
    {
      id: 5,
      title: 'Постройка портала',
      scene: '🌀',
      description: 'Нужно построить портал из 10 блоков обсидиана.',
      task: 'Напиши функцию: для каждого блока от 1 до 10 поставить обсидиан',
      hint: 'Используй: ДЛЯ КАЖДОГО, ОТ, ДО, блок, обсидиан',
      keywords: ['для', '10', 'обсидиан'],
      minWords: 3,
      reward: '🌀 Портал активирован',
      example: 'Пример: ДЛЯ КАЖДОГО блока ОТ 1 ДО 10 поставить обсидиан'
    },
    {
      id: 6,
      title: 'Крепость Края',
      scene: '🏰',
      description: 'Найди комнату с порталом в Крепости.',
      task: 'Напиши алгоритм поиска: проверяй каждую комнату, пока не найдешь портал',
      hint: 'Используй: ДЛЯ КАЖДОЙ, комната, проверить, портал',
      keywords: ['каждой', 'комнат', 'портал'],
      minWords: 3,
      reward: '🔮 Око Края',
      example: 'Пример: ДЛЯ КАЖДОЙ комнаты проверить есть ли портал'
    },
    {
      id: 7,
      title: 'Битва с Драконом',
      scene: '🐉',
      description: 'У дракона 200 HP, твой меч наносит 20 урона за удар.',
      task: 'Напиши цикл атаки: пока HP дракона > 0, атаковать мечом',
      hint: 'Используй: ПОКА, HP, больше, 0, атаковать',
      keywords: ['пока', 'hp', 'атак'],
      minWords: 3,
      reward: '🏆 Дракон повержен!',
      example: 'Пример: ПОКА HP дракона > 0 атаковать мечом'
    }
  ]

  const currentLevelData = levels[currentLevel]
  const isLastLevel = currentLevel === levels.length - 1

  const checkCode = () => {
    const code = userCode.toLowerCase().trim()

    if (code.length < 5) {
      setShowResult({
        isCorrect: false,
        message: 'Слишком короткий ответ! Попробуй написать больше.'
      })
      return
    }

    // Проверка на наличие ключевых слов
    const foundKeywords = currentLevelData.keywords.filter(keyword =>
      code.includes(keyword)
    )

    const hasEnoughKeywords = foundKeywords.length >= currentLevelData.minWords

    if (hasEnoughKeywords) {
      setShowResult({
        isCorrect: true,
        message: '✅ Отлично! Твой псевдокод работает!',
        foundKeywords: foundKeywords
      })
      setAttempts(0)
    } else {
      setAttempts(attempts + 1)
      setShowResult({
        isCorrect: false,
        message: `❌ Не хватает ключевых слов! Найдено: ${foundKeywords.join(', ')}. Попробуй еще раз!`,
        foundKeywords: foundKeywords
      })
    }
  }

  const handleNext = () => {
    if (showResult?.isCorrect) {
      setInventory([...inventory, currentLevelData.reward])

      if (!isLastLevel) {
        setCurrentLevel(currentLevel + 1)
        setUserCode('')
        setShowResult(null)
      }
    }
  }

  const restartQuest = () => {
    setCurrentLevel(0)
    setInventory([])
    setUserCode('')
    setShowResult(null)
    setAttempts(0)
  }

  const showHint = () => {
    alert(`💡 Подсказка:\n\n${currentLevelData.hint}\n\n${currentLevelData.example}`)
  }

  if (isLastLevel && showResult?.isCorrect) {
    return (
      <div className="minecraft-quest">
        <div className="victory-screen">
          <h1>🎉 Квест завершен! 🎉</h1>
          <div className="dragon-defeated">🐉</div>
          <h2>Ты победил Эндер Дракона!</h2>
          <p className="victory-message">
            Поздравляем! Ты прошел весь квест и научился писать псевдокод!
          </p>

          <div className="inventory-final">
            <h3>Собранные предметы:</h3>
            <div className="inventory-grid">
              {inventory.map((item, index) => (
                <div key={index} className="inventory-item">
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="stats">
            <p>🏆 Пройдено уровней: {levels.length}</p>
            <p>💎 Получено предметов: {inventory.length}</p>
          </div>

          <button className="restart-btn" onClick={restartQuest}>
            🔄 Пройти квест заново
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="minecraft-quest">
      <div className="quest-header">
        <h1>⚔️ Minecraft: Квест Программиста</h1>
        <div className="progress">
          Уровень {currentLevel + 1} / {levels.length}
        </div>
      </div>

      <div className="inventory-bar">
        <div className="inventory-label">📦 Инвентарь:</div>
        <div className="inventory-items">
          {inventory.length === 0 ? (
            <span className="empty-inventory">Пусто</span>
          ) : (
            inventory.map((item, index) => (
              <span key={index} className="inventory-item-small">
                {item}
              </span>
            ))
          )}
        </div>
      </div>

      <div className="level-container">
        <div className="level-scene">
          <div className="scene-icon">{currentLevelData.scene}</div>
          <h2>{currentLevelData.title}</h2>
          <p className="level-description">{currentLevelData.description}</p>
        </div>

        <div className="task-block">
          <h3>📋 Задание:</h3>
          <p className="task-text">{currentLevelData.task}</p>
        </div>

        <div className="code-editor">
          <div className="editor-header">
            <span>💻 Напиши свой псевдокод:</span>
            <button className="hint-btn" onClick={showHint}>
              💡 Подсказка
            </button>
          </div>
          <textarea
            className="code-input"
            value={userCode}
            onChange={(e) => setUserCode(e.target.value)}
            placeholder="Например: ЕСЛИ досок >= 4 ТО создать верстак"
            rows={5}
            disabled={showResult?.isCorrect}
          />

          {!showResult?.isCorrect && (
            <button className="check-btn" onClick={checkCode}>
              ✅ Проверить код
            </button>
          )}
        </div>

        {showResult && (
          <div className={`result-box ${showResult.isCorrect ? 'correct' : 'incorrect'}`}>
            <div className="result-icon">
              {showResult.isCorrect ? '✅' : '❌'}
            </div>
            <p className="result-message">{showResult.message}</p>

            {showResult.isCorrect && (
              <>
                <div className="reward-display">
                  🎁 Получено: {currentLevelData.reward}
                </div>
                <button className="next-btn" onClick={handleNext}>
                  {isLastLevel ? '🏆 Завершить квест!' : '➡️ Следующий уровень'}
                </button>
              </>
            )}

            {!showResult.isCorrect && attempts >= 2 && (
              <button className="hint-btn-large" onClick={showHint}>
                💡 Нужна подсказка?
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default MinecraftQuest
