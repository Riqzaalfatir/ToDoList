import { useState } from "react"
import TodoInput from "../components/TodoInput"
import TodoItem from "../components/TodoItem"
import type { Todo } from "../types/Todo" 

const TodoList = () => {
  const [todos, setTodos] = useState<Todo[]>([
    { id: 1, text: "Jalan Jalan Sore", completed: false },
    { id: 2, text: "Makan Malam", completed: false }
  ])

  const addTodo = (newtodo: string) => {
    const todo: Todo = {
      id: Date.now(),
      text: newtodo,
      completed: false
    }
    setTodos(prevTodos => [...prevTodos, todo])
  }

  const toggleTodo = (id: number) => {
    setTodos(
      todos.map(todo =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    )
  }

  const deleteTodo = (id: number) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-r from-blue-500 to-teal-500">
      <div className="w-full max-w-md bg-white rounded-lg shadow-lg p-6">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
          To-Do List
        </h1>

        <TodoInput addTodo={addTodo} />

        <ul className="space-y-4">
          {todos.map(todo => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={toggleTodo}
              onDelete={deleteTodo}
            />
          ))}
        </ul>
      </div>
    </div>
  )
}

export default TodoList
