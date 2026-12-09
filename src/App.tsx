import { useState, type FormEvent } from 'react'
import { useTodos } from './useTodos'

export default function App() {
  const { todos, add, toggle, remove, clearDone } = useTodos()
  const [text, setText] = useState('')

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    add(text)
    setText('')
  }

  const left = todos.filter((t) => !t.done).length

  return (
    <main className="app">
      <h1>할 일 메모</h1>

      <form onSubmit={onSubmit} className="add-form">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="할 일을 적고 Enter"
          aria-label="새 할 일"
        />
        <button type="submit">추가</button>
      </form>

      {todos.length === 0 ? (
        <p className="empty">아직 할 일이 없습니다.</p>
      ) : (
        <ul className="list">
          {todos.map((t) => (
            <li key={t.id} className={t.done ? 'done' : ''}>
              <label>
                <input type="checkbox" checked={t.done} onChange={() => toggle(t.id)} />
                <span>{t.text}</span>
              </label>
              <button className="remove" onClick={() => remove(t.id)} aria-label="삭제">
                ×
              </button>
            </li>
          ))}
        </ul>
      )}

      <footer>
        <span>남은 일 {left}개</span>
        <button onClick={clearDone} disabled={todos.length === left}>
          완료 항목 지우기
        </button>
      </footer>
    </main>
  )
}
