import React, { useRef, useState } from "react";
import {
  useAddTodoImagesMutation,
  useDeleteTodoImageMutation,
  useDeleteTodosMutation,
  useGetTodoFullInfiniteQuery,
  useGetTodosQuery,
} from "../store/redux";
import { NavLink } from "react-router-dom";
import Add from "./Add";
import "../App.css";
import Edit from "./Edit";

export default function About() {
  // let {data} = useGetTodosQuery(null)
  let [deleteTodos] = useDeleteTodosMutation();
  let [open, setOpen] = useState(false);
  const [editingTodo, setEditingTodo] = useState<any | null>(null);

  const [addTodoImages] = useAddTodoImagesMutation();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [targetTodoId, setTargetTodoId] = useState<number | null>(null);
  const [deleteTodoImage] = useDeleteTodoImageMutation();

  function openImagePicker(todoId: number) {
    setTargetTodoId(todoId);
    fileInputRef.current?.click();
  }

  async function handleImageChange(ev: React.ChangeEvent<HTMLInputElement>) {
    const files = ev.target.files;
    if (!files || files.length === 0 || targetTodoId === null) return;

    const formData = new FormData();
    Array.from(files).forEach((file) => {
      formData.append("images", file);
    });

    try {
      await addTodoImages({ id: targetTodoId, formData }).unwrap();
    } finally {
      ev.target.value = "";
      setTargetTodoId(null);
    }
  }

  const { data, isFetching, fetchNextPage, fetchPreviousPage, refetch } =
    useGetTodoFullInfiniteQuery(null);

  const handlePreviousPage = async () => {
    await fetchPreviousPage();
  };

  const handleNextPage = async () => {
    await fetchNextPage();
  };

  const handleRefetch = async () => {
    await refetch();
  };

  return (
    <>
      <div className="about-page">
        <div className="about-header">
          <button className="btn-add" onClick={() => setOpen(true)}>
            + Add
          </button>
          <NavLink className="nav-home" to={"/"}>
            HOME
          </NavLink>
        </div>

        <div className="todos-wrapper">
          {data?.pages?.map((user: any, index: number) => {
            return (
              <div className="todos-grid" key={index}>
                {user?.data?.map((e: any) => {
                  return (
                    <div className="todo-card" key={e.id}>
                      <h2>{e.name}</h2>
                      <h3>{e.description}</h3>
                      <p
                        className={`todo-status ${e.isCompleted ? "active" : "inactive"}`}
                      >
                        {e.isCompleted ? "Active" : "Inactive"}
                      </p>

                      <div className="todo-images">
                        {e?.images?.map((img: any) => (
                          <div className="todo-img-item" key={img.id}>
                            <img src={img.url} alt={e.name} />
                            <button
                              type="button"
                              className="btn-remove-img"
                              onClick={() => deleteTodoImage(img.id)}
                              title="Удалить картинку"
                            >
                              ×
                            </button>
                          </div>
                        ))}

                        <button
                          type="button"
                          className="btn-add-img"
                          onClick={() => openImagePicker(e.id)}
                          title="Добавить картинку"
                        >
                          +
                        </button>
                      </div>

                      <button
                        className="btn-todo-delete"
                        onClick={async () => {
                          await deleteTodos(e.id);
                        }}
                      >
                        Delete
                      </button>
                      <button
                        className="buttonEdit"
                        onClick={() => setEditingTodo(e)}
                      >
                        Edit
                      </button>
                    </div>
                  );
                })}
              </div>
            );
          })}

          <div className="about-footer-actions">
            <button className="btn-secondary" onClick={() => handleNextPage()}>
              Fetch More
            </button>
            <button className="btn-secondary" onClick={() => handleRefetch()}>
              Refetch
            </button>
          </div>
        </div>

        <Add open={open} setOpen={setOpen} />
        <Edit todo={editingTodo} onClose={() => setEditingTodo(null)} />
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          multiple
          style={{ display: "none" }}
          onChange={handleImageChange}
        />
      </div>
    </>
  );
}
