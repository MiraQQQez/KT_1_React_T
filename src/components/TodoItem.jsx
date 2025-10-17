import React, { useState } from 'react'
import './TodoItem.css'

// Компонент отдельного дела в чеклисте
function TodoItem({ todo, onDelete, onToggle, onEdit }) {
  // Состояние режима редактирования
  const [isEditing, setIsEditing] = useState(false)
  // Состояние текста при редактировании
  const [editText, setEditText] = useState(todo.text)

  // Сохранение изменений
  const handleSave = () => {
    if (editText.trim() !== '') {
      onEdit(todo.id, editText)
      setIsEditing(false)
    }
  }

  // Отмена редактирования
  const handleCancel = () => {
    setEditText(todo.text)
    setIsEditing(false)
  }

  // Обработка нажатия Enter для сохранения
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSave()
    } else if (e.key === 'Escape') {
      handleCancel()
    }
  }

  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      {/* Чекбокс для отметки выполнения */}
      <input
        type="checkbox"
        className="todo-checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
      />

      {/* Текст дела или поле редактирования */}
      {isEditing ? (
        <input
          type="text"
          className="edit-input"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onKeyDown={handleKeyPress}
          autoFocus
        />
      ) : (
        <span className={`todo-text ${todo.completed ? 'strikethrough' : ''}`}>
          {todo.text}
        </span>
      )}

      {/* Кнопки управления */}
      <div className="todo-actions">
        {isEditing ? (
          <>
            <button className="save-button" onClick={handleSave}>
              ✓
            </button>
            <button className="cancel-button" onClick={handleCancel}>
              ✕
            </button>
          </>
        ) : (
          <>
            <button className="edit-button" onClick={() => setIsEditing(true)}>
              ✏️
            </button>
            <button className="delete-button" onClick={() => onDelete(todo.id)}>
              🗑️
            </button>
          </>
        )}
      </div>
    </div>
  )
}

export default TodoItem
