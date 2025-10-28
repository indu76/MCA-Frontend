import React, { useEffect, useState } from "react";
import axios from "axios";

function Home() {
  const [data, setData] = useState([]);

  const loadTodos = async () => {
    try {
      const res = await axios.get("https://mca-backend-1.onrender.com/todos");
      setData(res.data);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    loadTodos();
  }, []);

  return (
    <>
      <h2>📋 All Tasks</h2>
      {data.length ? (
        data.map((t) => (
          <div className="task-card" key={t.id}>
            <h3>{t.task}</h3>
            <p className="status">
              Status: {t.completed ? "✅ Completed" : "❌ Pending"}
            </p>
            <p>ID: {t.id}</p>
          </div>
        ))
      ) : (
        <p>No tasks yet</p>
      )}
    </>
  );
}

export default Home;
