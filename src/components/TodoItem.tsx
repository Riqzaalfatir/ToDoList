import type { Todo } from "../types/Todo"

type TodoItemProps = {
  todo: Todo
  onToggle: (id: number) => void
  onDelete: (id: number) => void
}

const TodoItem = ({ todo, onToggle, onDelete }: TodoItemProps) => {
  return (
    <li
      className={`flex items-center justify-between p-4 rounded-lg shadow-md ${
        todo.completed ? "bg-gray-200 line-through" : "bg-teal-100"
      }`}
    >
      <span
        onClick={() => onToggle(todo.id)}
        className={`cursor-pointer ${
          todo.completed ? "text-gray-600" : "text-gray-800"
        }`}
      >
        {todo.text}
      </span>

      <button
        onClick={() => onDelete(todo.id)}
        className="text-red-500 hover:text-red-600 transition-all"
      >
        Delete
      </button>
    </li>
  )
}

export default TodoItem
