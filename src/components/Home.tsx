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
    <div>
      {data?.data?.map((user:any) => {
        return <div key={user.id}>
          <h2>{user.name}</h2>
          <h3>{user.age}</h3>
          <p>{user.status ? 'Active' : 'Inactive'}</p>
          <button onClick={async ()=> {await deleteUser(user.id), refetch()}}>Delete</button>
          <button onClick={() => setEditOpen(user)}>Edit</button>
        </div>
      })}
    </div>
    <AddDialog open={open} setOpen={setOpen} refetch={refetch}/>
    <EditDialog open={editOpen} setOpen={setEditOpen} user={editOpen} refetch={refetch} />
      </>
  )
}
