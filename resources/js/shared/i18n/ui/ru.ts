// The book's UI strings. Chapter text lives in the page slices: it is content, not UI.
export const ru = {
  book_title: "Как думает квантовый компьютер",
  brand: "Qubit Lab",
  book_kind: "Интерактивная книга",
  book_about:
    "Интерактивная книга о квантовых компьютерах: связный текст от простого к сложному, а вместо картинок — живые симуляции, которые можно крутить и проверять.",
  language: "Язык",
  nav_contents: "Оглавление",
  contents_title: "Оглавление",
  start: "Начать чтение",
  start_continue: "Продолжить",
  start_again: "Читать заново",
  chapter_open: "читать",
  chapter_soon: "скоро",
  chapter_read: "прочитано",
  chapter_next: "Дальше",
  chapter_next_soon: "Следующая глава пока пишется",
  chapter_back: "К оглавлению",
  summary_title: "Что запомнить",
  tasks_title: "Проверь себя",
  tasks_note: "Задачи необязательные: реши их сейчас или вернись к ним позже.",
  task_done: "решено",
  task_open: "не решено",
  math_show: "Покажи математику",
  chance_zero: "выпадет 0",
  chance_one: "выпадет 1",
  locale_suggest: "Эта книга есть на русском",
  locale_suggest_go: "Читать по-русски",
  locale_suggest_close: "Остаться на этом языке",
};

export type UiText = typeof ru;
