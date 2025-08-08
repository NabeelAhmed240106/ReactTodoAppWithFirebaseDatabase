import React, { useState, useEffect } from "react";
import Swal from "sweetalert2";
import { db } from "../Config/Firebase";
import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  getDocs
} from "firebase/firestore";

function TodoApp() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [editIndex, setEditIndex] = useState(null);
  const [editedText, setEditedText] = useState("");

  useEffect(() => {
    fetchTasks();
  }, []);

  async function fetchTasks() {
  
    try {
      const snap = await getDocs(collection(db, "task"));
      const docs = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      setTasks(docs);
      console.log(docs);
    } catch (err) {
      console.error("Fetch tasks error:", err);
    }
  }

  async function addTask() {
    if (!newTask.trim()) {
      Swal.fire({
        title: "No task entered!",
        text: "Please enter a task.",
        icon: "error",
        color: "black",
        background: "#727682",
        iconColor: "red",
        confirmButtonColor: "#283243",
      });
      return;
    }

    try {
      await addDoc(collection(db, "task"), {
        text: newTask
      });
      setNewTask("");
      fetchTasks();
    } catch (err) {
      console.error("Add task error:", err);
    }
  }

  async function deleteTask(id) {
    try {
      console.log(id)
      await deleteDoc(doc(db, "task", id));
      fetchTasks();
    } catch (err) {
      console.error("Delete task error:", err);
    }
  }

  async function deleteAllTask() {
    if (!tasks || tasks.length === 0) {
      Swal.fire({
        title: "No task entered!",
        text: "Please enter a task.",
        icon: "error",
        color: "black",
        background: "#727682",
        iconColor: "red",
        confirmButtonColor: "#283243",
      });
      return;
    }

    const result = await Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      color: "black",
      background: "#727682",
      iconColor: "warning",
      confirmButtonColor: "red",
      showCancelButton: true,
      cancelButtonColor: "#283243",
      confirmButtonText: "Yes, delete it!",
    });

    if (!result.isConfirmed) return;

    try {
      // const promises = tasks.map((t) => deleteDoc(doc(db, "task", t.id)));
      // await Promise.all(promises);

      setTasks([]);
      Swal.fire({
        title: "Deleted!",
        text: "Task has been deleted.",
        icon: "success",
        color: "black",
        confirmButtonColor: "#283243",
        background: "#727682",
      });
    } catch (err) {
      console.error("Delete all tasks error:", err);
      Swal.fire("Error", "Could not delete all tasks", "error");
    }
  }


  async function saveEdit(index) {
    const task = tasks[index];
    if (!task || !editedText.trim()) return;
    try {
      await updateDoc(doc(db, "task", task.id), { text: editedText });
      setEditIndex(null);
      setEditedText("");
      fetchTasks();
    } catch (err) {
      console.error("Update task error:", err);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-tr
    from-[#0f172a]
    to-[#334155] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-gradient-to-br
    from-[#d1d5db]
    via-[#6b7280]
    to-[#374151] rounded-xl p-6 space-y-4 hover:scale-110 duration-1000 shadow-lg shadow-black/70">
        <h1 className="text-2xl font-bold text-center text-gray-800">Todo App</h1>

        <div className="flex gap-2">
          <input
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            placeholder="Enter task"
            className="flex-grow p- my-2  rounded border"
          />
          <button
            onClick={addTask}
            className="bg-[#2B384B] text-white my-2 px-1 text-sm rounded hover:bg-[#3C4555] sm:px-3 sm:py-1 sm:text-base md:px-4 md:py-2 md:text-lg "
          >
            Add
          </button>
          <button
            onClick={deleteAllTask}
            className="my-2 px-1 bg-red-600 text-white text-sm rounded sm:px-2 sm:py-1 sm:text-base md:px-3 md:py-1 md:text-sm"
          >
            Delete All
          </button>
        </div>

        <ul className="space-y-2">
          {tasks.map((t, index) => (
            <li key={t.id} className="flex items-center justify-between p-2 bg-gray-50 rounded border hover:scale-x-95 duration-700 shadow-lg shadow-black/40">
              {editIndex === index ? (
                <>
                  <input
                    value={editedText}
                    onChange={(e) => setEditedText(e.target.value)}
                    className="flex-grow p-1 border rounded"
                  />
                  <button
                    onClick={() => saveEdit(index)}
                    className="px-2 mx-2 py-1 bg-green-200 text-white rounded"
                  >
                    💾
                  </button>
                </>
              ) : (
                <>
                  <span className="flex-grow">{t.text}</span>
                  <button
                    onClick={() => {
                      setEditIndex(index);
                      setEditedText(t.text);
                    }}
                    className="px-2 mx-2 py-1 bg-yellow-200 rounded"
                  >
                    ✏️
                  </button>
                </>
              )}
              <button
                onClick={() => deleteTask(t.id)}
                className="px-2 py-1 bg-red-300 text-white rounded"
              >
                ✖
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default TodoApp;
