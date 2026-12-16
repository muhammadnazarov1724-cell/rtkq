import React, { useState } from 'react'
import { useDeleteUsersMutation, useGetUsersQuery } from '../store/redux'
import AddDialog from './AddDialog'
import EditDialog from './EditDialog'
import { NavLink } from 'react-router-dom'

export default function Home() {
  const {data,refetch} = useGetUsersQuery(null)
  const [deleteUser] = useDeleteUsersMutation()
  const [open, setOpen] = useState(false)
  const [editOpen, setEditOpen] = useState<any>(false)
  return (
    <>
    <NavLink to={'About'}>About</NavLink>
    <button onClick={()=> setOpen(true)}>Add User</button>
<div className="box-list">
  {data?.data?.map((user: any) => (
    <div className="box" key={user.id}>
      <h2>{user.name}</h2>
      <h3>Age: {user.age}</h3>
      <p>{user.status ? 'Active' : 'Inactive'}</p>
      <div className="box-actions">
        <button
          className="btn-delete"
          onClick={async () => {
            await deleteUser(user.id)
            refetch()
          }}
        >
          Delete
        </button>
        <button className="btn-edit" onClick={() => setEditOpen(user)}>
          Edit
        </button>
      </div>
    </div>
  ))}
</div>
    <AddDialog open={open} setOpen={setOpen} refetch={refetch}/>
    <EditDialog open={editOpen} setOpen={setEditOpen} user={editOpen} refetch={refetch} />
      </>
  )
}
