import React, { useState } from "react";
import axios from "axios";

function Update() {
  const [todo, setTodo] = useState({ id: "", task: "", completed: false });
  const [msg, setMsg] = useState("");

  const handleUpdate = async () => {
    try {
      const res = await axios.put(
        `https://mca-backend-1.onrender.com/todos/${todo.id}`,
        todo
      );
      setMsg(res.data.msg);
    } catch (e) {
      setMsg(e.message);
    }
  };

  return (
    <>
      <h2>✏️ Update Task</h2>
      <input
        type="text"
        placeholder="ID"
        value={todo.id}
        onChange={(e) => setTodo({ ...todo, id: e.target.value })}
      />
      <input
        type="text"
        placeholder="New Task"
        value={todo.task}
        onChange={(e) => setTodo({ ...todo, task: e.target.value })}
      />
      <label>
        Completed:
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={(e) => setTodo({ ...todo, completed: e.target.checked })}
        />
      </label>
      <br />
      <button onClick={handleUpdate}>Update</button>
      {msg && <p className="msg">{msg}</p>}
    </>
  );
}

export default Update;
