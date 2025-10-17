import React, { useState } from 'react'
import TodoItem from './TodoItem'
import './Checklist.css'

// Главный компонент чеклиста
function Checklist() {
  // Состояние для хранения списка дел
  const [todos, setTodos] = useState([])
  // Состояние для нового дела
  const [newTodo, setNewTodo] = useState('')

  // Добавление нового дела
  const addTodo = () => {
    if (newTodo.trim() !== '') {
      const todo = {
        id: Date.now(), // Уникальный ID на основе времени
        text: newTodo,
        completed: false
      }
      setTodos([...todos, todo])
      setNewTodo('') // Очистка поля ввода
    }
  }

  // Удаление дела по ID
  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  // Переключение статуса выполнения дела
  const toggleComplete = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  // Редактирование текста дела
  const editTodo = (id, newText) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, text: newText } : todo
    ))
  }

  // Обработка нажатия Enter для добавления дела
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      addTodo()
    }
  }

  return (
    <div className="checklist-container">
      <h1 className="checklist-title">📝 Мой чеклист дел</h1>
      
      {/* Форма добавления нового дела */}
      <div className="add-todo-section">
        <input
          type="text"
          className="todo-input"
          placeholder="Введите новое дело..."
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          onKeyPress={handleKeyPress}
        />
        <button className="add-button" onClick={addTodo}>
          Добавить
        </button>
      </div>

      {/* Список дел */}
      <div className="todos-list">
        {todos.length === 0 ? (
          <p className="empty-message">Список дел пуст. Добавьте первое дело!</p>
        ) : (
          todos.map(todo => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onDelete={deleteTodo}
              onToggle={toggleComplete}
              onEdit={editTodo}
            />
          ))
        )}
      </div>

      {/* Статистика */}
      {todos.length > 0 && (
        <div className="stats">
          <p>Всего дел: {todos.length} | Выполнено: {todos.filter(t => t.completed).length}</p>
        </div>
      )}
    </div>
  )
}

export default Checklist
