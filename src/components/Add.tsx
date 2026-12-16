import React, { useState } from 'react'
import { useAddTodosMutation, useGetUsersQuery } from '../store/redux'
import '../App.css'

export default function Add({
  open,
  setOpen,
}: {
  open: boolean
setOpen: (v: boolean) => void}) {
  const { data } = useGetUsersQuery(null)
  const [addTodo, { isLoading }] = useAddTodosMutation()

  const initialForm = {
    name: '',
    description: '',
    isCompleted: 'false',
    priority: 'medium',
    dueDate: '',
    userId: '',
  }

  const [form, setForm] = useState(initialForm)
  const [images, setImages] = useState<FileList | null>(null)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  async function postUser(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()

    const formData = new FormData()
    formData.append('name', form.name)
    formData.append('description', form.description)
    formData.append('userId', String(form.userId))

    if (images) {
      Array.from(images).forEach((file) => {
        formData.append('images', file)
      })
    }

    try {
      await addTodo(formData).unwrap()
      setForm(initialForm)
      setImages(null)
      e.currentTarget.reset()
      setOpen(false)
    } catch (err) {
      console.error('Ошибка создания:', err)
    }
  }

  return (
    <dialog className="add-dialog" open={open}>
  <form className="add-dialog-form" onSubmit={postUser}>
    <input
      name="name"
      value={form.name}
      onChange={handleChange}
      placeholder="Name"
      required
    />
    <input
      name="description"
      value={form.description}
      onChange={handleChange}
      placeholder="Description"
      required
    />

    <select
      name="isCompleted"
      value={form.isCompleted}
      onChange={handleChange}
    >
      <option value="false">Не выполнена (Active)</option>
      <option value="true">Выполнена (Completed)</option>
    </select>

    <input
      type="file"
      name="images"
      multiple
      accept="image/*"
      onChange={(e) => setImages(e.target.files)}
      required
    />

    <select
      name="userId"
      value={form.userId}
      onChange={handleChange}
      required
    >
      <option value="">Выберите пользователя</option>
      {data?.data?.map((el: any) => (
        <option value={el.id} key={el.id}>
          {el.name} {el.id}
        </option>
      ))}
    </select>

    <div className="add-dialog-actions">
      <button
        type="button"
        className="btn-dialog-cancel"
        onClick={() => setOpen(false)}
      >
        Отмена
      </button>
      <button
        type="submit"
        className="btn-dialog-submit"
        disabled={isLoading}
      >
        Сохранить
      </button>
    </div>
  </form>
</dialog>
  )
}