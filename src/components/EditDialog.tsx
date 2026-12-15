import { useEditUserMutation } from '../store/redux'

export default function EditDialog({ open, setOpen, user, refetch }: any) {
  const [editUser] = useEditUserMutation()

  const edUser = async (e: any) => {
    e.preventDefault()

    await editUser({
      id: user.id,
      name: e.target.name.value,
      age: e.target.age.value,
      status: e.target.status.value === 'true',
    })

    refetch()
    setOpen(false)
  }

  return (
    <dialog open={open}>
      <form key={user?.id} onSubmit={edUser}>
        <input type="text" name="name" defaultValue={user?.name} placeholder="Name..." required />
        <input type="number" name="age" defaultValue={user?.age} placeholder="Age..." required />
        <select name="status" defaultValue={user?.status ? 'true' : 'false'}>
          <option value="true">Active</option>
          <option value="false">Inactive</option>
        </select>
        <button type="submit">Save</button>
        <button type="button" onClick={() => setOpen(false)}>Close</button>
      </form>
    </dialog>
  )
}