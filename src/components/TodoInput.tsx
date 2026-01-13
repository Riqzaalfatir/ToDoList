import { useState, type ChangeEvent, type FormEvent } from "react"

type TodoInputProps = {
  addTodo: (text: string) => void
}

const TodoInput = ({ addTodo }: TodoInputProps) => {
  const [newTodo, setNewTodo] = useState("")

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setNewTodo(e.target.value)
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!newTodo.trim()) return

    addTodo(newTodo)
    setNewTodo("")
  }

  return (
    <form onSubmit={handleSubmit} className="mb-4 flex">
      <input
        value={newTodo}
        onChange={handleChange}
        type="text"
        className="w-full px-4 py-2 border rounded-l-lg focus:outline-none focus:ring-2 focus:ring-teal-400"
        placeholder="Tambah todo..."
      />
      <button
        type="submit"
        className="bg-teal-400 px-6 py-2 rounded-r-lg text-white font-bold"
      >
        Add
      </button>
    </form>
  )
}

export default TodoInput
