import { useState } from 'react'
import './JeopardyGame.css'

const JeopardyGame = ({ addScore }) => {
  const [difficulty, setDifficulty] = useState(null)
  const [selectedQuestion, setSelectedQuestion] = useState(null)
  const [answeredQuestions, setAnsweredQuestions] = useState(new Set())
  const [selectedAnswer, setSelectedAnswer] = useState(null)

  const questionsByDifficulty = {
    easy: [
      {
        name: '🎮 Простые Игры',
        questions: [
          {
            points: 10,
            question: 'Что делает персонаж в игре когда мы нажимаем кнопку?',
            options: ['Выполняет команду', 'Двигается или действует', 'Меняет цвет', 'Сохраняется'],
            correct: 1
          },
          {
            points: 20,
            question: 'Как называется картинка персонажа в игре?',
            options: ['Текстура', 'Спрайт', 'Иконка', 'Аватар'],
            correct: 1
          },
          {
            points: 30,
            question: 'Что нужно делать много раз в игре?',
            options: ['Сохранять', 'Повторять действия', 'Загружать', 'Изменять настройки'],
            correct: 1
          },
          {
            points: 40,
            question: 'Как называется ошибка в программе?',
            options: ['Глитч', 'Баг', 'Крэш', 'Лаг'],
            correct: 1
          },
          {
            points: 50,
            question: 'Что делает компьютер с программой?',
            options: ['Сохраняет', 'Читает', 'Выполняет', 'Проверяет'],
            correct: 2
          }
        ]
      },
      {
        name: '🎨 Цвета и Формы',
        questions: [
          {
            points: 10,
            question: 'Сколько основных цветов на экране компьютера?',
            options: ['2', '3', '4', '5'],
            correct: 1
          },
          {
            points: 20,
            question: 'Что можно изменить у картинки?',
            options: ['Только цвет', 'Только размер', 'Размер и цвет', 'Только яркость'],
            correct: 2
          },
          {
            points: 30,
            question: 'Как называется когда объект становится больше?',
            options: ['Масштабирование', 'Увеличение', 'Растяжение', 'Расширение'],
            correct: 1
          },
          {
            points: 40,
            question: 'Что показывает координата X?',
            options: ['Положение слева-направо', 'Положение вверх-вниз', 'Размер объекта', 'Скорость движения'],
            correct: 0
          },
          {
            points: 50,
            question: 'Что показывает координата Y?',
            options: ['Положение слева-направо', 'Положение вверх-вниз', 'Глубина', 'Угол поворота'],
            correct: 1
          }
        ]
      },
      {
        name: '🔢 Числа',
        questions: [
          {
            points: 10,
            question: 'Что делает команда "+1"?',
            options: ['Увеличивает на один', 'Уменьшает на один', 'Удваивает', 'Обнуляет'],
            correct: 0
          },
          {
            points: 20,
            question: 'Сколько будет 2 + 2 в программировании?',
            options: ['22', '4', '3', '5'],
            correct: 1
          },
          {
            points: 30,
            question: 'Что значит "больше" в коде?',
            options: ['<', '>', '>=', '=>'],
            correct: 1
          },
          {
            points: 40,
            question: 'Как сделать число меньше?',
            options: ['Умножить на ноль', 'Отнять', 'Разделить', 'Прибавить минус'],
            correct: 1
          },
          {
            points: 50,
            question: 'Что делает умножение на 2?',
            options: ['Прибавляет 2', 'Удваивает число', 'Делит на 2', 'Возводит в квадрат'],
            correct: 1
          }
        ]
      },
      {
        name: '🎯 Команды',
        questions: [
          {
            points: 10,
            question: 'Что делает команда СТОП?',
            options: ['Замедляет', 'Останавливает', 'Ускоряет', 'Перезапускает'],
            correct: 1
          },
          {
            points: 20,
            question: 'Что делает команда СТАРТ?',
            options: ['Запускает', 'Останавливает', 'Проверяет', 'Сохраняет'],
            correct: 0
          },
          {
            points: 30,
            question: 'Для чего нужна команда ЕСЛИ?',
            options: ['Для проверки условия', 'Для повтора', 'Для остановки', 'Для вычисления'],
            correct: 0
          },
          {
            points: 40,
            question: 'Что делает команда ПОВТОРИТЬ?',
            options: ['Делает один раз', 'Делает дважды', 'Повторяет много раз', 'Останавливает'],
            correct: 2
          },
          {
            points: 50,
            question: 'Что делает команда ЖДАТЬ?',
            options: ['Замедляет программу', 'Делает паузу', 'Останавливает навсегда', 'Проверяет условие'],
            correct: 1
          }
        ]
      },
      {
        name: '⭐ Простые Слова',
        questions: [
          {
            points: 10,
            question: 'Как называется список команд?',
            options: ['Алгоритм', 'Программа', 'Скрипт', 'Код'],
            correct: 1
          },
          {
            points: 20,
            question: 'Где мы пишем программы?',
            options: ['В редакторе кода', 'На компьютере', 'В браузере', 'В приложении'],
            correct: 1
          },
          {
            points: 30,
            question: 'Что такое код?',
            options: ['Команды для компьютера', 'Шифр', 'Пароль', 'Программа'],
            correct: 0
          },
          {
            points: 40,
            question: 'Кто пишет программы?',
            options: ['Разработчик', 'Программист', 'Кодер', 'Инженер'],
            correct: 1
          },
          {
            points: 50,
            question: 'Что нужно чтобы написать программу?',
            options: ['Только компьютер', 'Компьютер и знания', 'Только интернет', 'Специальная клавиатура'],
            correct: 1
          }
        ]
      }
    ],
    medium: [
      {
        name: '🎬 Аниме и Мультики',
        questions: [
          {
            points: 10,
            question: 'В каком аниме главный герой хочет стать королем пиратов?',
            options: ['One Piece', 'Fairy Tail', 'Bleach', 'Naruto'],
            correct: 0
          },
          {
            points: 20,
            question: 'В "Холодном сердце" Эльза создает много снежинок. Какая команда повторяет действие?',
            options: ['FOR', 'LOOP', 'REPEAT', 'WHILE'],
            correct: 1
          },
          {
            points: 30,
            question: 'Какое устройство в программировании помогает найти ошибки?',
            options: ['Compiler', 'Debugger', 'Interpreter', 'Linker'],
            correct: 1
          },
          {
            points: 40,
            question: 'В Minecraft мы строим из блоков. Как называются "блоки" в программировании?',
            options: ['Функции', 'Модули', 'Классы', 'Методы'],
            correct: 0
          },
          {
            points: 50,
            question: 'На каком языке программируют в Roblox?',
            options: ['JavaScript', 'Lua', 'Python', 'C#'],
            correct: 1
          }
        ]
      },
      {
        name: '💻 Базовые Команды',
        questions: [
          {
            points: 10,
            question: 'Как называется программа где мы пишем код?',
            options: ['Редактор кода', 'Компилятор', 'Терминал', 'Браузер'],
            correct: 0
          },
          {
            points: 20,
            question: 'Как ЕСЛИ по-английски?',
            options: ['THEN', 'IF', 'WHEN', 'CASE'],
            correct: 1
          },
          {
            points: 30,
            question: 'Какая команда выводит текст на экран?',
            options: ['DISPLAY', 'PRINT', 'SHOW', 'OUTPUT'],
            correct: 1
          },
          {
            points: 40,
            question: 'Что означает слово "bug"?',
            options: ['Ошибка в программе', 'Вирус', 'Новая функция', 'Медленная работа'],
            correct: 0
          },
          {
            points: 50,
            question: 'Какая первая программа у всех программистов?',
            options: ['Hello World', 'My First App', 'Start Program', 'Test Code'],
            correct: 0
          }
        ]
      },
      {
        name: '🎮 Игровой Код',
        questions: [
          {
            points: 10,
            question: 'В Scratch какой блок заставит спрайт двигаться вверх?',
            options: ['Изменить Y', 'Изменить X', 'Повернуть на 90', 'Переместить'],
            correct: 0
          },
          {
            points: 20,
            question: 'Что нужно изменить чтобы персонаж двигался быстрее?',
            options: ['Скорость', 'Позицию', 'Размер', 'Направление'],
            correct: 0
          },
          {
            points: 30,
            question: 'В "Ральфе" программа ломается. Как это называется?',
            options: ['Баг', 'Глитч', 'Крэш', 'Лаг'],
            correct: 0
          },
          {
            points: 40,
            question: 'Что делает цикл в программе?',
            options: ['Повторяет действия', 'Проверяет условие', 'Сохраняет данные', 'Выводит результат'],
            correct: 0
          },
          {
            points: 50,
            question: 'В Among Us ищут предателя. Как называется поиск ошибок?',
            options: ['Тестирование', 'Отладка', 'Компиляция', 'Рефакторинг'],
            correct: 1
          }
        ]
      },
      {
        name: '🤖 Роботы',
        questions: [
          {
            points: 10,
            question: 'WALL-E повторяет работу много раз. Какой это цикл?',
            options: ['Бесконечный', 'Конечный', 'Условный', 'Вложенный'],
            correct: 0
          },
          {
            points: 20,
            question: 'Как называется набор правил для робота?',
            options: ['Алгоритм', 'Инструкция', 'Протокол', 'Процедура'],
            correct: 0
          },
          {
            points: 30,
            question: 'Что помогает программам общаться?',
            options: ['API', 'URL', 'HTTP', 'JSON'],
            correct: 0
          },
          {
            points: 40,
            question: 'В "Моане" она следует инструкциям. Как это называется?',
            options: ['Алгоритм', 'План', 'Программа', 'Схема'],
            correct: 0
          },
          {
            points: 50,
            question: 'Как называется способность компьютера учиться?',
            options: ['Машинное обучение', 'Искусственный интеллект', 'Нейросеть', 'Автоматизация'],
            correct: 0
          }
        ]
      },
      {
        name: '🔧 Инструменты',
        questions: [
          {
            points: 10,
            question: 'Где хранятся данные в программе?',
            options: ['В переменной', 'В функции', 'В файле', 'В памяти'],
            correct: 0
          },
          {
            points: 20,
            question: 'Что делает функция?',
            options: ['Выполняет набор команд', 'Хранит данные', 'Проверяет условия', 'Создает переменные'],
            correct: 0
          },
          {
            points: 30,
            question: 'Для чего нужен цикл FOR?',
            options: ['Для повторения определенное количество раз', 'Для проверки условия', 'Для хранения данных', 'Для вызова функций'],
            correct: 0
          },
          {
            points: 40,
            question: 'Что такое массив?',
            options: ['Список элементов', 'Набор функций', 'Группа переменных', 'Коллекция данных'],
            correct: 0
          },
          {
            points: 50,
            question: 'Что делает оператор ==?',
            options: ['Сравнивает на равенство', 'Присваивает значение', 'Складывает числа', 'Проверяет тип'],
            correct: 0
          }
        ]
      }
    ],
    hard: [
      {
        name: '🎯 Алгоритмы',
        questions: [
          {
            points: 10,
            question: 'Какая сложность у линейного поиска?',
            options: ['O(log n)', 'O(n)', 'O(n²)', 'O(1)'],
            correct: 1
          },
          {
            points: 20,
            question: 'Что такое рекурсия?',
            options: ['Функция вызывающая сама себя', 'Вложенный цикл', 'Условный оператор', 'Итерация'],
            correct: 0
          },
          {
            points: 30,
            question: 'Какой алгоритм сортировки самый быстрый в среднем?',
            options: ['Merge Sort', 'Quick Sort', 'Heap Sort', 'Bubble Sort'],
            correct: 1
          },
          {
            points: 40,
            question: 'Что такое стек?',
            options: ['LIFO структура', 'FIFO структура', 'Двусвязная структура', 'Древовидная структура'],
            correct: 0
          },
          {
            points: 50,
            question: 'Для чего используется бинарный поиск?',
            options: ['Для поиска в отсортированном массиве', 'Для поиска в любом массиве', 'Для сортировки данных', 'Для удаления элементов'],
            correct: 0
          }
        ]
      },
      {
        name: '🔨 Структуры Данных',
        questions: [
          {
            points: 10,
            question: 'Что такое связный список?',
            options: ['Цепочка узлов со ссылками', 'Непрерывный массив', 'Хеш-таблица', 'Бинарное дерево'],
            correct: 0
          },
          {
            points: 20,
            question: 'Чем хеш-таблица отличается от массива?',
            options: ['Быстрый поиск по ключу', 'Последовательный доступ', 'Фиксированный размер', 'Сортированное хранение'],
            correct: 0
          },
          {
            points: 30,
            question: 'Что такое бинарное дерево?',
            options: ['Дерево где у узла максимум 2 потомка', 'Дерево с тремя потомками', 'Связный список', 'Хеш-таблица'],
            correct: 0
          },
          {
            points: 40,
            question: 'В чем разница между стеком и очередью?',
            options: ['LIFO vs FIFO', 'Статический vs динамический', 'Быстрый vs медленный', 'Простой vs сложный'],
            correct: 0
          },
          {
            points: 50,
            question: 'Что такое граф?',
            options: ['Набор вершин и ребер', 'Линейная структура', 'Древовидная иерархия', 'Упорядоченный список'],
            correct: 0
          }
        ]
      },
      {
        name: '💡 ООП',
        questions: [
          {
            points: 10,
            question: 'Что такое класс?',
            options: ['Шаблон для создания объектов', 'Экземпляр объекта', 'Функция высшего порядка', 'Модуль кода'],
            correct: 0
          },
          {
            points: 20,
            question: 'Что такое наследование?',
            options: ['Получение свойств родительского класса', 'Копирование кода', 'Композиция объектов', 'Делегирование методов'],
            correct: 0
          },
          {
            points: 30,
            question: 'Что такое инкапсуляция?',
            options: ['Сокрытие внутренней реализации', 'Публичный доступ к данным', 'Множественное наследование', 'Агрегация объектов'],
            correct: 0
          },
          {
            points: 40,
            question: 'Что такое полиморфизм?',
            options: ['Способность принимать разные формы', 'Единственный тип данных', 'Статическая типизация', 'Перегрузка операторов'],
            correct: 0
          },
          {
            points: 50,
            question: 'Что такое абстракция?',
            options: ['Упрощение сложной системы', 'Детальная реализация', 'Конкретный класс', 'Прямое наследование'],
            correct: 0
          }
        ]
      },
      {
        name: '🌐 Веб-разработка',
        questions: [
          {
            points: 10,
            question: 'Что такое DOM?',
            options: ['Document Object Model', 'Data Object Manager', 'Dynamic Output Module', 'Database Object Mapper'],
            correct: 0
          },
          {
            points: 20,
            question: 'Для чего нужен JSON?',
            options: ['Для обмена данными', 'Для стилизации страниц', 'Для компиляции кода', 'Для анимации элементов'],
            correct: 0
          },
          {
            points: 30,
            question: 'Что делает async/await?',
            options: ['Работает с асинхронным кодом', 'Ускоряет выполнение', 'Создает потоки', 'Оптимизирует память'],
            correct: 0
          },
          {
            points: 40,
            question: 'Что такое REST API?',
            options: ['Архитектурный стиль для веб-сервисов', 'Протокол передачи данных', 'Язык запросов', 'Система баз данных'],
            correct: 0
          },
          {
            points: 50,
            question: 'Что такое замыкание (closure)?',
            options: ['Функция с доступом к внешним переменным', 'Закрытый модуль', 'Приватный класс', 'Изолированная область'],
            correct: 0
          }
        ]
      },
      {
        name: '🔐 Продвинутое',
        questions: [
          {
            points: 10,
            question: 'Что такое Big O нотация?',
            options: ['Оценка сложности алгоритма', 'Размер файла', 'Версия языка', 'Тип данных'],
            correct: 0
          },
          {
            points: 20,
            question: 'Что такое мемоизация?',
            options: ['Кеширование результатов функции', 'Сохранение в БД', 'Очистка памяти', 'Сжатие данных'],
            correct: 0
          },
          {
            points: 30,
            question: 'Что делает garbage collector?',
            options: ['Очищает неиспользуемую память', 'Удаляет файлы', 'Компилирует код', 'Проверяет синтаксис'],
            correct: 0
          },
          {
            points: 40,
            question: 'Что такое дженерики (generics)?',
            options: ['Параметризованные типы', 'Глобальные переменные', 'Общие функции', 'Базовые классы'],
            correct: 0
          },
          {
            points: 50,
            question: 'Что такое design pattern?',
            options: ['Типовое решение проблемы', 'Стиль оформления кода', 'Архитектура приложения', 'Шаблон интерфейса'],
            correct: 0
          }
        ]
      }
    ],
    anime: [
      {
        name: '🏴‍☠️ One Piece',
        questions: [
          {
            points: 10,
            question: 'Фрукты Дьявола дают силу но с уязвимостью к воде. Что это в коде?',
            options: ['Trade-off решение', 'Критический баг', 'Зависимость', 'Побочный эффект'],
            correct: 0
          },
          {
            points: 20,
            question: 'Хаки Наблюдения предсказывает атаки. Какой паттерн?',
            options: ['Polling', 'Observer', 'Predictor', 'Watcher'],
            correct: 1
          },
          {
            points: 30,
            question: 'Понеглифы хранят древнюю информацию. Что читает их?',
            options: ['Компилятор', 'Декодер', 'Парсер', 'Интерпретатор'],
            correct: 2
          },
          {
            points: 40,
            question: 'Каждый член команды имеет роль. Как в ООП?',
            options: ['Наследование', 'Инкапсуляция', 'Полиморфизм', 'Композиция'],
            correct: 3
          },
          {
            points: 50,
            question: 'Робин читает Понеглифы что никто не может. Что это?',
            options: ['Уникальный метод', 'Приватная функция', 'Абстракция', 'Интерфейс класса'],
            correct: 0
          }
        ]
      },
      {
        name: '🍜 Naruto',
        questions: [
          {
            points: 10,
            question: 'Замена - техника подмены собой бревна. Какой паттерн?',
            options: ['Adapter', 'Proxy', 'Decorator', 'Facade'],
            correct: 1
          },
          {
            points: 20,
            question: 'Кучиёсе вызывает существо из другого мира. Что это?',
            options: ['Import модуля', 'Вызов API', 'Создание объекта', 'Загрузка данных'],
            correct: 1
          },
          {
            points: 30,
            question: 'Расенган - вращение чакры в руке. Какая структура?',
            options: ['Цикл while', 'Рекурсия', 'Итератор', 'Generator'],
            correct: 0
          },
          {
            points: 40,
            question: 'Режим Отшельника усиливает силы временно. Что это?',
            options: ['Оптимизация', 'Буферизация', 'Кеширование', 'Мемоизация'],
            correct: 2
          },
          {
            points: 50,
            question: 'Эдо Тенсей воскрешает мертвых с багами памяти. Что это?',
            options: ['Восстановление из бэкапа', 'Клонирование с ошибками', 'Десериализация', 'Загрузка снапшота'],
            correct: 1
          }
        ]
      },
      {
        name: '⚔️ Sword Art Online',
        questions: [
          {
            points: 10,
            question: 'Игроки не могут выйти из игры. Какая ошибка?',
            options: ['Memory leak', 'Infinite loop', 'Deadlock', 'Stack overflow'],
            correct: 2
          },
          {
            points: 20,
            question: 'Смерть в игре = смерть в реальности. Что это?',
            options: ['Exception', 'Fatal error', 'Critical bug', 'Segmentation fault'],
            correct: 1
          },
          {
            points: 30,
            question: 'Кристаллы телепортации мгновенно перемещают. Что это?',
            options: ['Jump statement', 'GOTO', 'Redirect', 'Context switch'],
            correct: 0
          },
          {
            points: 40,
            question: 'Меню открывается жестом руки. Какой интерфейс?',
            options: ['CLI', 'API', 'GUI', 'REST'],
            correct: 2
          },
          {
            points: 50,
            question: 'Кардинал система автоматически банит читеров. Что это?',
            options: ['Validation', 'Authentication', 'Anti-cheat сервис', 'Security layer'],
            correct: 2
          }
        ]
      },
      {
        name: '⚡ Покемон',
        questions: [
          {
            points: 10,
            question: 'Покеболы хранят покемонов в сжатом виде. Что это?',
            options: ['Архивация', 'Сериализация', 'Компрессия', 'Шифрование'],
            correct: 1
          },
          {
            points: 20,
            question: 'Слабости типов (вода > огонь). Какая логика?',
            options: ['Switch-case', 'If-else цепь', 'Lookup table', 'Pattern matching'],
            correct: 2
          },
          {
            points: 30,
            question: 'Покемон изучает 4 атаки максимум. Что это?',
            options: ['Массив фикс. размера', 'Ограничение памяти', 'Буфер', 'Стек размером 4'],
            correct: 0
          },
          {
            points: 40,
            question: 'Торговля покемонами между игроками. Какой протокол?',
            options: ['HTTP', 'P2P exchange', 'TCP/IP', 'WebSocket'],
            correct: 1
          },
          {
            points: 50,
            question: 'Mega Evolution временно меняет форму. Что это?',
            options: ['Temporary mutation', 'State override', 'Runtime polymorphism', 'Dynamic casting'],
            correct: 2
          }
        ]
      },
      {
        name: '🔥 Атака Титанов',
        questions: [
          {
            points: 10,
            question: 'Титаны регенерируют любые раны кроме затылка. Что это?',
            options: ['Healing algorithm', 'Self-repair', 'Exception handling', 'Critical section'],
            correct: 3
          },
          {
            points: 20,
            question: 'Память передается при поедании титана. Какой механизм?',
            options: ['Data transfer', 'Memory copy', 'State inheritance', 'Deep clone'],
            correct: 2
          },
          {
            points: 30,
            question: 'Эрен видит будущее через Пути. Что это?',
            options: ['Prediction', 'Time-travel', 'Shared memory', 'Cache hit'],
            correct: 2
          },
          {
            points: 40,
            question: 'Зик может контролировать титанов криком. Какой паттерн?',
            options: ['Observer', 'Command', 'Broadcast', 'Pub-Sub'],
            correct: 2
          },
          {
            points: 50,
            question: 'Координата соединяет всех Элдийцев вне времени. Что это?',
            options: ['Global state', 'Shared context', 'Distributed system', 'Event bus'],
            correct: 2
          }
        ]
      }
    ]
  }

  const categories = difficulty ? questionsByDifficulty[difficulty] : []

  const handleQuestionClick = (categoryIndex, questionIndex) => {
    const key = `${categoryIndex}-${questionIndex}`
    if (!answeredQuestions.has(key)) {
      setSelectedQuestion({ categoryIndex, questionIndex, key })
      setSelectedAnswer(null)
    }
  }

  const handleClose = () => {
    if (selectedQuestion) {
      setAnsweredQuestions(new Set([...answeredQuestions, selectedQuestion.key]))
    }
    setSelectedQuestion(null)
    setSelectedAnswer(null)
  }

  const handleAnswerSelect = (answerIndex) => {
    setSelectedAnswer(answerIndex)
  }

  const handleAwardPoints = (team) => {
    if (selectedQuestion) {
      const question = categories[selectedQuestion.categoryIndex].questions[selectedQuestion.questionIndex]
      addScore(team, question.points)
      handleClose()
    }
  }

  const isCorrectAnswer = () => {
    if (selectedQuestion === null || selectedAnswer === null) return false
    const question = categories[selectedQuestion.categoryIndex].questions[selectedQuestion.questionIndex]
    return selectedAnswer === question.correct
  }

  const handleDifficultySelect = (level) => {
    setDifficulty(level)
    setAnsweredQuestions(new Set())
    setSelectedQuestion(null)
    setSelectedAnswer(null)
  }

  const handleBackToMenu = () => {
    setDifficulty(null)
    setAnsweredQuestions(new Set())
    setSelectedQuestion(null)
    setSelectedAnswer(null)
  }

  if (!difficulty) {
    return (
      <div className="jeopardy-game">
        <h1>🎬 Своя Игра: Программирование</h1>
        <p className="difficulty-subtitle">Выберите режим игры</p>

        <div className="difficulty-selection">
          <div className="difficulty-card easy-card" onClick={() => handleDifficultySelect('easy')}>
            <div className="difficulty-icon">🌱</div>
            <h2>Минимальная</h2>
            <p className="difficulty-description">Основы программирования</p>
            <ul className="difficulty-features">
              <li>Простые концепции</li>
              <li>Для детей 7-9 лет</li>
              <li>Базовые команды</li>
            </ul>
          </div>

          <div className="difficulty-card medium-card" onClick={() => handleDifficultySelect('medium')}>
            <div className="difficulty-icon">⭐</div>
            <h2>Средняя</h2>
            <p className="difficulty-description">Уверенный старт</p>
            <ul className="difficulty-features">
              <li>Игры и мультики</li>
              <li>Для детей 10-12 лет</li>
              <li>Циклы и функции</li>
            </ul>
          </div>

          <div className="difficulty-card hard-card" onClick={() => handleDifficultySelect('hard')}>
            <div className="difficulty-icon">🚀</div>
            <h2>Максимальная</h2>
            <p className="difficulty-description">Продвинутый уровень</p>
            <ul className="difficulty-features">
              <li>Алгоритмы и структуры</li>
              <li>Для детей 12-14 лет</li>
              <li>ООП и веб-разработка</li>
            </ul>
          </div>

          <div className="difficulty-card anime-card" onClick={() => handleDifficultySelect('anime')}>
            <div className="difficulty-icon">🎌</div>
            <h2>Режим Аниме</h2>
            <p className="difficulty-description">Программирование через аниме</p>
            <ul className="difficulty-features">
              <li>One Piece, Naruto, SAO</li>
              <li>Покемон, Атака Титанов</li>
              <li>Аллегории на код</li>
            </ul>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="jeopardy-game">
      <div className="game-header-controls">
        <button className="back-to-difficulty-btn" onClick={handleBackToMenu}>
          ← Изменить режим
        </button>
        <h1>
          🎬 Своя Игра
          {difficulty === 'easy' && ' - Минимальная 🌱'}
          {difficulty === 'medium' && ' - Средняя ⭐'}
          {difficulty === 'hard' && ' - Максимальная 🚀'}
          {difficulty === 'anime' && ' - Режим Аниме 🎌'}
        </h1>
      </div>

      <div className="jeopardy-board">
        {categories.map((category, catIndex) => (
          <div key={catIndex} className="jeopardy-category">
            <div className="category-header">{category.name}</div>
            {category.questions.map((question, qIndex) => {
              const key = `${catIndex}-${qIndex}`
              const isAnswered = answeredQuestions.has(key)

              return (
                <div
                  key={qIndex}
                  className={`question-cell ${isAnswered ? 'answered' : ''}`}
                  onClick={() => handleQuestionClick(catIndex, qIndex)}
                >
                  {isAnswered ? '✓' : question.points}
                </div>
              )
            })}
          </div>
        ))}
      </div>

      {selectedQuestion && (
        <div className="modal-overlay" onClick={handleClose}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{categories[selectedQuestion.categoryIndex].name}</h2>
              <div className="modal-points">
                {categories[selectedQuestion.categoryIndex].questions[selectedQuestion.questionIndex].points} очков
              </div>
            </div>

            <div className="modal-question">
              {categories[selectedQuestion.categoryIndex].questions[selectedQuestion.questionIndex].question}
            </div>

            {selectedAnswer === null ? (
              <div className="answer-options">
                {categories[selectedQuestion.categoryIndex].questions[selectedQuestion.questionIndex].options.map((option, index) => (
                  <button
                    key={index}
                    className="answer-option"
                    onClick={() => handleAnswerSelect(index)}
                  >
                    {option}
                  </button>
                ))}
              </div>
            ) : (
              <>
                <div className={`result-message ${isCorrectAnswer() ? 'correct-result' : 'incorrect-result'}`}>
                  {isCorrectAnswer() ? (
                    <div className="correct-feedback">
                      <div className="result-icon">✅</div>
                      <h3>Правильно!</h3>
                      <p>Отличный ответ!</p>
                    </div>
                  ) : (
                    <div className="incorrect-feedback">
                      <div className="result-icon">❌</div>
                      <h3>Неправильно</h3>
                      <p>Правильный ответ: <strong>{categories[selectedQuestion.categoryIndex].questions[selectedQuestion.questionIndex].options[categories[selectedQuestion.categoryIndex].questions[selectedQuestion.questionIndex].correct]}</strong></p>
                    </div>
                  )}
                </div>

                {isCorrectAnswer() && (
                  <div className="modal-actions">
                    <button className="team-button team1-btn" onClick={() => handleAwardPoints(1)}>
                      Команда 1 (+{categories[selectedQuestion.categoryIndex].questions[selectedQuestion.questionIndex].points} очков)
                    </button>
                    <button className="team-button team2-btn" onClick={() => handleAwardPoints(2)}>
                      Команда 2 (+{categories[selectedQuestion.categoryIndex].questions[selectedQuestion.questionIndex].points} очков)
                    </button>
                  </div>
                )}
              </>
            )}

            <div className="modal-close-section">
              <button className="close-btn" onClick={handleClose}>
                {selectedAnswer !== null && !isCorrectAnswer() ? 'Закрыть' : selectedAnswer !== null ? 'Продолжить' : 'Закрыть'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default JeopardyGame
