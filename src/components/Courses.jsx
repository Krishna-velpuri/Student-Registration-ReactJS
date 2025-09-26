import React, { useState } from "react";
import { genId } from "../utils";

export default function Courses({ courses, setCourses }) {
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editingName, setEditingName] = useState("");

  const create = () => {
    setError("");
    const trimmed = name.trim();
    if (!trimmed) return setError("Name is required.");
    if (courses.some((c) => c.name.toLowerCase() === trimmed.toLowerCase()))
      return setError("A course with that name already exists.");
    setCourses([...courses, { id: genId(), name: trimmed }]);
    setName("");
  };

  const startEdit = (c) => {
    setEditingId(c.id);
    setEditingName(c.name);
    setError("");
  };
  const saveEdit = () => {
    const trimmed = editingName.trim();
    if (!trimmed) return setError("Name is required.");
    if (courses.some((c) => c.name.toLowerCase() === trimmed.toLowerCase() && c.id !== editingId))
      return setError("Another course already uses that name.");
    setCourses(courses.map((c) => (c.id === editingId ? { ...c, name: trimmed } : c)));
    setEditingId(null);
    setEditingName("");
  };
  const del = (id) => {
    if (!confirm("Delete this course? Offerings that referenced it will remain but lose a human-readable name.")) return;
    setCourses(courses.filter((c) => c.id !== id));
  };

  return (
    <div className="grid">
      <div className="card">
        <h3 style={{ marginBottom: 8 }}>Create Course</h3>
        <div className="form-row">
          <input
            type="text"
            placeholder="e.g., English, Hindi, Urdu"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <button className="button" onClick={create}>Add</button>
        </div>
        {error && <div className="error">{error}</div>}
      </div>

      <div className="card">
        <h3 style={{ marginBottom: 8 }}>Existing Courses</h3>
        {courses.length === 0 && <div className="note">No courses yet.</div>}
        {courses.map((c) => (
          <div key={c.id} className="item">
            <div>
              {editingId === c.id ? (
                <>
                  <input value={editingName} onChange={(e) => setEditingName(e.target.value)} />
                  <div style={{ marginTop: 6 }}><small className="note">Editing</small></div>
                </>
              ) : (
                <div>
                  <div className="label">{c.name}</div>
                  <small>ID: {c.id}</small>
                </div>
              )}
            </div>

            <div className="actions">
              {editingId === c.id ? (
                <>
                  <button className="icon-btn" onClick={saveEdit}>Save</button>
                  <button className="icon-btn" onClick={() => { setEditingId(null); setEditingName(""); }}>Cancel</button>
                </>
              ) : (
                <>
                  <button className="icon-btn" onClick={() => startEdit(c)}>Edit</button>
                  <button className="icon-btn" onClick={() => del(c.id)}>Delete</button>
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
