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
  tagTypes:['Todos'],
  endpoints: (build) => ({
    getTodos: build.query<ITodos, string>({
      query: () => ``,
      providesTags:['Todos']
    }),
    deleteTodos: build.mutation<null, number>({
      query: (id) => ({
        url: `/${id}`,
        method: 'DELETE'
      }),
      invalidatesTags:['Todos']
    }),
 getTodoFull: build.infiniteQuery<ITodos[], null, number>({
      providesTags: ['Todos'],
      infiniteQueryOptions: {
        initialPageParam: 1,
        maxPages: 2,
        getNextPageParam: (
          lastPage,
          allPages,
          lastPageParam,
          allPageParams,
        ) => lastPageParam + 1,
      },
      query({ pageParam }) {
        return `?page=${pageParam}`
      },
    }),
    addTodos: build.mutation<null, any>({
      query: (newUser) => ({
        url: ``,
        method: 'POST',
        body: newUser,
      }),
      invalidatesTags: ['Todos']
  }), 
editTodos: build.mutation<any, { id: number; body: any }>({
  query: ({ id, body }) => ({
    url: `/${id}`,
    method: 'PUT',
    body,
  }),
  invalidatesTags: ['Todos'],
}),
addTodoImages: build.mutation<any, { id: number; formData: FormData }>({
  query: ({ id, formData }) => ({
    url: `/${id}/images`,
    method: 'POST',
    body: formData,
  }),
  invalidatesTags: ['Todos'],
}),
deleteTodoImage: build.mutation<any, number>({
  query: (imageId) => ({
    url: `/images/${imageId}`,
    method: 'DELETE',
  }),
  invalidatesTags: ['Todos'],
}),
 }),
})

export const { useGetTodosQuery, useDeleteTodosMutation, useAddTodosMutation, useGetTodoFullInfiniteQuery, useEditTodosMutation, useAddTodoImagesMutation, useDeleteTodoImageMutation } = todosApi