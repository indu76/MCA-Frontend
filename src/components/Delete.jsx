import React, { useState } from "react";
import axios from "axios";

function Delete() {
  const [id, setId] = useState("");
  const [msg, setMsg] = useState("");

  const handleDelete = async () => {
    try {
      const res = await axios.delete(`https://mca-backend-1.onrender.com/todos/${id}`);
      setMsg(res.data.msg);
    } catch (e) {
      setMsg(e.message);
    }
  };

  return (
    <>
      <h2>🗑️ Delete Task</h2>
      <input
        type="text"
        placeholder="Task ID"
        value={id}
        onChange={(e) => setId(e.target.value)}
      />
      <br />
      <button onClick={handleDelete}>Delete</button>
      {msg && <p className="msg">{msg}</p>}
    </>
  );
}

export default Delete;
