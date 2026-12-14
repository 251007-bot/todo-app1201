
'use client'

import { useEffect, useState } from 'react'
import TodoFilter from './TodoFilter'
import TodoForm from './TodoForm'
import TodoList from './TodoList'

import {
  addTodo,
  clearDone,
  countDone,
  countRemaining,
  deleteTodo,
  editTodo,
  filterTodos,
  toggleTodo,
} from '@/lib/todos'

import { loadTodos, saveTodos } from '@/lib/storage'

// Send changes to the API without interrupting the local app.
function syncWithApi(method, body) {
  if (typeof fetch !== 'function') return

  fetch('/api/tasks', {
    method,
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  }).catch(() => {
    // The app continues working with localStorage if the API is unavailable.
  })
}

export default function TodoApp() {
  const [todos, setTodos] = useState(loadTodos)
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    saveTodos(todos)
  }, [todos])

  function handleAdd(text) {
    const updatedTodos = addTodo(todos, text)
    const newTodo = updatedTodos[updatedTodos.length - 1]

    setTodos(updatedTodos)

    syncWithApi('POST', {
      id: newTodo.id,
      text: newTodo.text,
    })
  }

  function handleToggle(id) {
    const target = todos.find((todo) => todo.id === id)
    if (!target) return

    setTodos(toggleTodo(todos, id))

    syncWithApi('PATCH', {
      id,
      done: !target.done,
    })
  }

  function handleDelete(id) {
    setTodos(deleteTodo(todos, id))

    syncWithApi('DELETE', { id })
  }

  function handleEdit(id, text) {
    const trimmed = text.trim()
    if (trimmed === '') return

    setTodos(editTodo(todos, id, trimmed))

    syncWithApi('PATCH', {
      id,
      text: trimmed,
    })
  }

  function handleClearDone() {
    if (!window.confirm('完了済みの TODO を削除しますか？')) return

    const completedTodos = todos.filter((todo) => todo.done)

    setTodos(clearDone(todos))

    completedTodos.forEach((todo) => {
      syncWithApi('DELETE', { id: todo.id })
    })
  }

  function clearAll() {
    if (!window.confirm('すべての TODO を削除しますか？')) return

    todos.forEach((todo) => {
      syncWithApi('DELETE', { id: todo.id })
    })

    setTodos([])
  }

  const doneCount = countDone(todos)
  const remaining = countRemaining(todos)
  const visibleTodos = filterTodos(todos, filter)

  return (
    <div>
      <TodoForm onAdd={handleAdd} />

      <TodoFilter value={filter} onChange={setFilter} />

      <TodoList
        todos={visibleTodos}
        onToggle={handleToggle}
        onDelete={handleDelete}
        onEdit={handleEdit}
      />

      {todos.length > 0 && (
        <p>
          全 {todos.length} 件 / 完了 {doneCount} 件 / 残り {remaining} 件
        </p>
      )}

      <button onClick={handleClearDone} disabled={doneCount === 0}>
        完了済みを削除
      </button>

      <button onClick={clearAll} disabled={todos.length === 0}>
        すべて削除
      </button>
    </div>
  )
}
