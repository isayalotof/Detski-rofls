import { useState } from 'react'
import JeopardyGame from './components/JeopardyGame'
import SantaCode from './components/SantaCode'
import BugHunting from './components/BugHunting'
import ChristmasTree from './components/ChristmasTree'
import SequenceGame from './components/SequenceGame'
import MinecraftQuest from './components/MinecraftQuest'
import Snowflakes from './components/Snowflakes'

function App() {
  const [currentGame, setCurrentGame] = useState(null)
  const [team1Score, setTeam1Score] = useState(0)
  const [team2Score, setTeam2Score] = useState(0)

  const games = [
    {
      id: 'jeopardy',
      title: '🎬 Своя Игра',
      description: 'Викторина на тему программирования в аниме и мультиках Диснея',
      component: JeopardyGame
    },
    {
      id: 'minecraft-quest',
      title: '⚔️ Minecraft: Квест Программиста',
      description: 'Пиши псевдокод на русском и проходи квест от досок до дракона!',
      component: MinecraftQuest
    },
    {
      id: 'santa-code',
      title: '🎅 Код Деда Мороза',
      description: 'Алгоритмические задачи и логические головоломки',
      component: SantaCode
    },
    {
      id: 'bug-hunting',
      title: '🐛 Новогодний Баг-Хантинг',
      description: 'Найди ошибки в коде и исправь их!',
      component: BugHunting
    },
    {
      id: 'christmas-tree',
      title: '🎄 Алгоритмическая Елка',
      description: 'Викторина на знание терминов программирования',
      component: ChristmasTree
    },
    {
      id: 'sequence',
      title: '❄️ Новогодние Последовательности',
      description: 'Найди закономерность в новогодних алгоритмах',
      component: SequenceGame
    }
  ]

  const addScore = (team, points) => {
    if (team === 1) {
      setTeam1Score(prev => prev + points)
    } else {
      setTeam2Score(prev => prev + points)
    }
  }

  const resetScores = () => {
    setTeam1Score(0)
    setTeam2Score(0)
  }

  if (currentGame) {
    const game = games.find(g => g.id === currentGame)
    const GameComponent = game.component

    return (
      <>
        <Snowflakes />
        <div className="app">
          <div className="game-container">
            <button className="back-button" onClick={() => setCurrentGame(null)}>
              ← Вернуться в меню
            </button>
            <GameComponent addScore={addScore} />
          </div>
        </div>
      </>
    )
  }

  return (
    <>
      <Snowflakes />
      <div className="app">
      <header className="header">
        <h1>🎄 Новогодние Игры 🎅</h1>
        <p>Программирование для юных кодеров!</p>
      </header>

      <div className="scoreboard">
        <div className="team team-1">
          <h2>Команда 1 🔴</h2>
          <div className="score">{team1Score}</div>
          <div className="controls">
            <button onClick={() => setTeam1Score(prev => Math.max(0, prev - 10))}>-10</button>
            <button onClick={() => setTeam1Score(prev => prev + 10)}>+10</button>
          </div>
        </div>

        <div className="team team-2">
          <h2>Команда 2 🔵</h2>
          <div className="score">{team2Score}</div>
          <div className="controls">
            <button onClick={() => setTeam2Score(prev => Math.max(0, prev - 10))}>-10</button>
            <button onClick={() => setTeam2Score(prev => prev + 10)}>+10</button>
          </div>
        </div>
      </div>

      <div style={{ textAlign: 'center', marginBottom: '20px' }}>
        <button
          onClick={resetScores}
          style={{
            background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
            color: 'white',
            border: 'none',
            padding: '12px 30px',
            fontSize: '1.1em',
            borderRadius: '10px',
            cursor: 'pointer',
            fontWeight: 'bold',
            boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)'
          }}
        >
          Сбросить счет
        </button>
      </div>

      <div className="menu">
        {games.map(game => (
          <div
            key={game.id}
            className="menu-item"
            onClick={() => setCurrentGame(game.id)}
          >
            <h2>{game.title}</h2>
            <p>{game.description}</p>
          </div>
        ))}
      </div>
    </div>
    </>
  )
}

export default App
