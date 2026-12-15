import React, { useState } from 'react'
import { useDeleteTodosMutation, useGetTodosQuery } from '../store/redux'
import { NavLink } from 'react-router-dom'
import Add from './Add'

export default function About() {

    let {data, refetch} = useGetTodosQuery(null)
    let [deleteTodos] = useDeleteTodosMutation()
    let [open,setOpen] = useState(false)

  return (
    <>
    <button onClick={()=> setOpen(true)}>Add</button>
    <NavLink to={'/'}>HOME</NavLink>
    <div>
        {data?.data?.map((user:any) => {
            return <div key={user.id}>
                <h2>{user.name}</h2>
                <p>{user.description}</p>
                <p>{user.isCompleted ? 'Active' : 'Inactive'}</p>
                {user.images?.map((img) => {
                return <img key={img.id} src={img.url} style={{ width: 120, height: 'auto' }}/>
                })}        
                <button onClick={async ()=> {await deleteTodos(user.id), refetch()}}>Delete</button>       
            </div>
        })}
    </div>
    <Add open={open} setOpen={setOpen}/>
        </>
  )
}
