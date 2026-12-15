import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { IData } from '../types/users'
import type { ITodos } from '../types/todos'

export const userApi = createApi({
  reducerPath: 'userApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://to-dos-api.softclub.tj/api/users' }),
  endpoints: (build) => ({
    getUsers: build.query<IData, string>({
      query: () => ``,
    }),
    deleteUsers: build.mutation<null, number>({
      query: (id) => ({
        url: `/${id}`,
        method: 'DELETE'
      }),
    }),
    addUser: build.mutation<null, any>({
      query: (newUser) => ({
        url: ``,
        method: 'POST',
        body: newUser,
      }),
  }),
    editUser: build.mutation<null, any>({
       query: (user) => ({
        url: `/${user.id}`,
        method: 'PUT',
        body: user,
       }),
}),
})
})

export const { useGetUsersQuery, useDeleteUsersMutation, useAddUserMutation, useEditUserMutation } = userApi



// TODOS
export const todosApi = createApi({
  reducerPath: 'todosApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://to-dos-api.softclub.tj/api/todos' }),
  endpoints: (build) => ({
    getTodos: build.query<ITodos, string>({
      query: () => ``,
    }),
    deleteTodos: build.mutation<null, number>({
      query: (id) => ({
        url: `/${id}`,
        method: 'DELETE'
      }),
    }),
    addTodos: build.mutation<null, any>({
      query: (newUser) => ({
        url: ``,
        method: 'POST',
        body: newUser,
      }),
  }),  }),
})

export const { useGetTodosQuery, useDeleteTodosMutation, useAddTodosMutation } = todosApi