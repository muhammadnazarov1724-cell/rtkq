import React from 'react'
import { useEditTodosMutation, useGetUsersQuery } from '../store/redux'
import '../App.css'

export default function Edit({
  todo,
  onClose,
}: {
  todo: any | null
  onClose: () => void
}) {
  const { data: usersData } = useGetUsersQuery(null)
  const [editTodos, { isLoading }] = useEditTodosMutation()

  async function handleEdit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault()
    if (!todo) return

    const fd = new FormData(ev.currentTarget)

    await editTodos({
      id: todo.id,
      body: {
        name: String(fd.get('name') ?? ''),
        description: String(fd.get('description') ?? ''),
        userId: Number(fd.get('userId')),
      },
    }).unwrap()

    onClose()
  }

  return (
   <dialog className="edit-dialog" open={Boolean(todo)}>
  {todo && (
    <form className="edit-dialog-form" key={todo.id} onSubmit={handleEdit}>
      <input
        name="name"
        defaultValue={todo.name ?? ''}
        placeholder="Name"
        required
      />
      <input
        name="description"
        defaultValue={todo.description ?? ''}
        placeholder="Description"
        required
      />
      <select
        name="userId"
        defaultValue={String(todo.userId ?? '')}
        required
      >
        {usersData?.data?.map((el: any) => (
          <option value={el.id} key={el.id}>
            {el.name} {el.id}
          </option>
        ))}
      </select>

      <div className="edit-dialog-actions">
        <button
          type="button"
          className="btn-edit-cancel"
          onClick={onClose}
        >
          Отмена
        </button>
        <button
          type="submit"
          className="btn-edit-save"
          disabled={isLoading}
        >
          Сохранить
        </button>
      </div>
    </form>
  )}
</dialog>
  )
}