# Детективное судоку

**Логическая головоломка · браузерная демоверсия**

[Играть в браузере](https://laubakhmilena.github.io/detective-sudoku/) · [Кейс](https://github.com/laubakhmilena/laubakhmilena/blob/portfolio-design/projects/detective-sudoku/README.md) · [Дизайн](https://github.com/laubakhmilena/laubakhmilena/blob/portfolio-design/projects/detective-sudoku/GAME_DESIGN.md) · [Видео](https://github.com/laubakhmilena/laubakhmilena/blob/portfolio-design/projects/detective-sudoku/media/play.mp4) · [Запуск](#запуск) · [Портфолио](https://github.com/laubakhmilena/laubakhmilena/blob/portfolio-design/README.md)

Я подготовила 12 дел и спроектировала правила рассадки. Игрок сопоставляет слова участников с комнатами и предметами. Когда все заняли места, остаётся выяснить, кто оказался рядом с жертвой в одной комнате.

![Игровой процесс на GitHub Pages](https://raw.githubusercontent.com/laubakhmilena/laubakhmilena/portfolio-design/projects/detective-sudoku/media/board.jpg)

## Игровое решение

В «Книжной лавке» кресло у витрины задаёт положение Анны. Оно исключает целую строку для Бориса, хотя одно из мест в ней подходит под его показание о кассе. В разборе показываю, как совместила эти ограничения и устроила подсказки.

<details>
<summary>Другие экраны исходной версии</summary>

![Реальная партия: дело «Книжная лавка»](docs/screenshots/gameplay.webp)

![Главное меню Детективного судоку](docs/screenshots/start.webp)

![Каталог и фильтры дел](docs/screenshots/02-case-catalog.webp)

![Интерактивное обучение](docs/screenshots/04-interactive-tutorial.webp)

</details>

## Управление

Мышью или касанием выберите карточку участника, затем клетку. Через панель доступны заметки, отмена хода, подсказка и проверка.

## Проверка 14 декабря 2026 года

Автотесты подтвердили одно решение у каждого из 12 авторских дел и 300 задач генератора. В браузере Codex проверил три размещения, заметку и первую подсказку.

[Отчёт проекта](reports/release-audit.md) · [Общий отчёт](https://github.com/laubakhmilena/laubakhmilena/blob/portfolio-design/projects/QA.md)

Автотесты данных из корня проекта

```bash
node tests/independent-data.test.mjs
node tests/endless-data.test.mjs
```

## Запуск

В корне репозитория выполните `python -m http.server 8000` и откройте `http://localhost:8000/`. Для запуска без платформенного SDK используйте [ветку демоверсии](https://github.com/laubakhmilena/detective-sudoku/tree/portfolio-demo). В ней прогресс хранится в браузере. Интеграции Яндекс Игр в демо отключены.

## Файлы проекта

`data/`, `js/`, `styles/` — данные и игра; `assets/` — оригинальная графика; `platform/` — SDK; `tests/`, `tools/`, `reports/` — проверки и сборка.

## Автор и лицензия

[Милена Лаубах (laubakhmilena)](https://github.com/laubakhmilena). Отдельная лицензия не указана.
