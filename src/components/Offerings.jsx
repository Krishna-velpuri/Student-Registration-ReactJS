import React, { useState, useMemo } from "react";
import { genId } from "../utils";

export default function Offerings({
  courses,
  courseTypes,
  offerings,
  setOfferings,
  registrations = [],
}) {
  const [selectedCourse, setSelectedCourse] = useState("");
  const [selectedCourseType, setSelectedCourseType] = useState("");
  const [error, setError] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [editingId, setEditingId] = useState(null);
  const [editCourse, setEditCourse] = useState("");
  const [editCourseType, setEditCourseType] = useState("");

  // Create new offering
  const create = () => {
    setError("");
    if (!selectedCourse || !selectedCourseType) {
      return setError("Both course and course type must be selected.");
    }
    if (
      offerings.some(
        (o) => o.courseId === selectedCourse && o.courseTypeId === selectedCourseType
      )
    ) {
      return setError("This offering already exists.");
    }
    setOfferings([
      ...offerings,
      { id: genId(), courseId: selectedCourse, courseTypeId: selectedCourseType },
    ]);
    setSelectedCourse("");
    setSelectedCourseType("");
  };

  // Edit existing
  const startEdit = (o) => {
    setEditingId(o.id);
    setEditCourse(o.courseId);
    setEditCourseType(o.courseTypeId);
    setError("");
  };

  const saveEdit = () => {
    if (!editCourse || !editCourseType) {
      return setError("Both course and course type must be selected.");
    }
    if (
      offerings.some(
        (o) =>
          o.id !== editingId &&
          o.courseId === editCourse &&
          o.courseTypeId === editCourseType
      )
    ) {
      return setError("Another offering with same association exists.");
    }
    setOfferings(
      offerings.map((o) =>
        o.id === editingId
          ? { ...o, courseId: editCourse, courseTypeId: editCourseType }
          : o
      )
    );
    setEditingId(null);
  };

  const del = (id) => {
    if (!confirm("Delete this offering?")) return;
    setOfferings(offerings.filter((o) => o.id !== id));
  };

  // Enriched for labels
  const enriched = useMemo(() => {
    return offerings.map((o) => {
      const course = courses.find((c) => c.id === o.courseId);
      const ctype = courseTypes.find((ct) => ct.id === o.courseTypeId);
      const label = `${ctype ? ctype.name : "(type missing)"} - ${
        course ? course.name : "(course missing)"
      }`;
      const students = registrations.filter((r) => r.offeringId === o.id);
      return { ...o, label, studentsCount: students.length };
    });
  }, [offerings, courses, courseTypes, registrations]);

  const shown =
    filterType === "all"
      ? enriched
      : enriched.filter((e) => e.courseTypeId === filterType);

  return (
    <div className="grid">
      <div className="card">
        <h3>Create Course Offering</h3>
        <div className="form-row" style={{ marginTop: 8 }}>
          <select
            value={selectedCourseType}
            onChange={(e) => setSelectedCourseType(e.target.value)}
          >
            <option value="">Select Course Type</option>
            {courseTypes.map((ct) => (
              <option key={ct.id} value={ct.id}>
                {ct.name}
              </option>
            ))}
          </select>

          <select
            value={selectedCourse}
            onChange={(e) => setSelectedCourse(e.target.value)}
          >
            <option value="">Select Course</option>
            {courses.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>

          <button className="button" onClick={create}>
            Create
          </button>
        </div>
        {error && <div className="error">{error}</div>}

        <div style={{ marginTop: 12 }}>
          <label style={{ fontSize: 13, color: "#374151" }}>
            Filter by Course Type
          </label>
          <div style={{ marginTop: 8 }} className="form-row">
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
            >
              <option value="all">All</option>
              {courseTypes.map((ct) => (
                <option key={ct.id} value={ct.id}>
                  {ct.name}
                </option>
              ))}
            </select>
            <div style={{ flex: 1 }} />
          </div>
        </div>
      </div>

      <div className="card">
        <h3>Available Offerings</h3>
        {shown.length === 0 && <div className="note">No offerings to show.</div>}
        {shown.map((o) => (
          <div key={o.id} className="item">
            <div>
              {editingId === o.id ? (
                <>
                  <div style={{ display: "flex", gap: 8 }}>
                    <select
                      value={editCourseType}
                      onChange={(e) => setEditCourseType(e.target.value)}
                    >
                      <option value="">Type</option>
                      {courseTypes.map((ct) => (
                        <option key={ct.id} value={ct.id}>
                          {ct.name}
                        </option>
                      ))}
                    </select>
                    <select
                      value={editCourse}
                      onChange={(e) => setEditCourse(e.target.value)}
                    >
                      <option value="">Course</option>
                      {courses.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <small className="note">Editing</small>
                </>
              ) : (
                <>
                  <div className="label">{o.label}</div>
                  <small>{o.studentsCount} registered</small>
                </>
              )}
            </div>
            <div className="actions">
              {editingId === o.id ? (
                <>
                  <button className="icon-btn" onClick={saveEdit}>
                    Save
                  </button>
                  <button
                    className="icon-btn"
                    onClick={() => setEditingId(null)}
                  >
                    Cancel
                  </button>
                </>
              ) : (
                <>
                  <button className="icon-btn" onClick={() => startEdit(o)}>
                    Edit
                  </button>
                  <button className="icon-btn" onClick={() => del(o.id)}>
                    Delete
                  </button>
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

