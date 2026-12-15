import { useAddUserMutation } from '../store/redux'

export default function AddDialog({ open, setOpen, refetch }: any) {
  const [addUser] = useAddUserMutation()

  const addNewUser = async (e: any) => {
    e.preventDefault()

    await addUser({
      name: e.target.name.value,
      age: Number(e.target.age.value),
      status: e.target.status.value === 'true',
    })

    refetch()
    setOpen(false)
    e.target.reset()
  }

  return (
    <dialog open={open}>
      <form onSubmit={addNewUser}>
        <input type="text" name="name" placeholder="Name..." required />
        <input type="number" name="age" placeholder="Age..." required />
        <select name="status">
          <option value="true">Active</option>
          <option value="false">Inactive</option>
        </select>
        <button type="submit">Add</button>
        <button type="button" onClick={() => setOpen(false)}>Close</button>
      </form>
    </dialog>
  )
}