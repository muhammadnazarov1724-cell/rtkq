import React, { useState } from 'react'
import { useAddTodosMutation, useGetUsersQuery } from '../store/redux' // и хук получения users, если нужен список

export default function Add({ open, setOpen }: { open: boolean; setOpen: (v: boolean) => void }) {
  const {data,refetch} = useGetUsersQuery(null)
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



  async function postUser(e: any) {
    e.preventDefault()

    const formData = new FormData()
    formData.append('name', form.name)
    formData.append('description', form.description)
    formData.append('isCompleted', String(form.isCompleted === 'true'))
    formData.append('priority', form.priority)
    if (form.dueDate) formData.append('dueDate', form.dueDate)
    formData.append('userId', form.userId)

    if (images) {
      Array.from(images).forEach((file) => {
        formData.append('images', file)
      })
    }

    await addTodo(formData).unwrap()
    refetch()
    setImages(null)
    e.currentTarget.reset()
    setOpen(false)
  }

  return (
    <dialog open={open}>
      <form onSubmit={postUser}>
        <input
          name="name"
          placeholder="Name"
          required
        />
        <input
          name="description"

          placeholder="Description"
          required
        />

<select
    name="isCompleted"
  >
    <option value="false">Не выполнена (Active)</option>
    <option value="true">Выполнена (Completed)</option>
  </select>


        <select onChange={(e)=> ("userId",e.target.value)}>
            {data?.data?.map((el) => {
                return <option value={el.id} key={el.id}>
                    {el.name} {el.id}
                </option>
            })}
        </select>

        <button type="button" onClick={() => setOpen(false)}>Отмена</button>
        <button type="submit" disabled={isLoading}>Сохранить</button>
      </form>
    </dialog>
  )
}