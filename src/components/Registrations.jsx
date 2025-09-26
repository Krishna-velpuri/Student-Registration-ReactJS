import React, { useState, useMemo } from "react";
import { genId, emailIsValid } from "../utils";

export default function Registrations({ offerings, registrations, setRegistrations, courses, courseTypes }) {
  const [offeringId, setOfferingId] = useState("");
  const [studentName, setStudentName] = useState("");
  const [studentEmail, setStudentEmail] = useState("");
  const [error, setError] = useState("");

  const offeringLabels = useMemo(() => {
    return offerings.map(o => {
      const course = courses.find(c => c.id === o.courseId);
      const ctype = courseTypes.find(ct => ct.id === o.courseTypeId);
      return { ...o, label: `${ctype ? ctype.name : "(type removed)"} - ${course ? course.name : "(course removed)"}` };
    });
  }, [offerings, courses, courseTypes]);

  const create = () => {
    setError("");
    if (!offeringId) return setError("Select an offering.");
    const nameTrim = studentName.trim();
    const emailTrim = studentEmail.trim();
    if (!nameTrim) return setError("Student name is required.");
    if (!emailIsValid(emailTrim)) return setError("Valid email is required.");
    // optional: prevent duplicate registration with same email for same offering
    if (registrations.some(r => r.offeringId === offeringId && r.email.toLowerCase() === emailTrim.toLowerCase()))
      return setError("This student (email) is already registered for the selected offering.");

    setRegistrations([...registrations, { id: genId(), offeringId, name: nameTrim, email: emailTrim, createdAt: Date.now() }]);
    setStudentName("");
    setStudentEmail("");
  };

  const byOffering = registrations.filter(r => r.offeringId === offeringId);

  const del = (id) => {
    if (!confirm("Remove this registration?")) return;
    setRegistrations(registrations.filter(r => r.id !== id));
  };

  return (
    <div className="grid">
      <div className="card">
        <h3>Register Student</h3>
        <div className="form-row" style={{ marginTop: 8 }}>
          <select value={offeringId} onChange={(e) => setOfferingId(e.target.value)}>
            <option value="">Select Offering</option>
            {offeringLabels.map(o => <option key={o.id} value={o.id}>{o.label}</option>)}
          </select>
        </div>

        <div className="form-row">
          <input type="text" placeholder="Student full name" value={studentName} onChange={(e) => setStudentName(e.target.value)} />
        </div>
        <div className="form-row">
          <input type="email" placeholder="Student email" value={studentEmail} onChange={(e) => setStudentEmail(e.target.value)} />
          <button className="button" onClick={create}>Register</button>
        </div>
        {error && <div className="error">{error}</div>}
        <div style={{ marginTop: 8 }} className="note">Email is required and must be valid.</div>
      </div>

      <div className="card">
        <h3>Registered Students</h3>
        {!offeringId && <div className="note">Select an offering to view its registered students.</div>}
        {offeringId && byOffering.length === 0 && <div className="note">No students registered for this offering yet.</div>}
        {byOffering.map(r => (
          <div key={r.id} className="item">
            <div>
              <div className="label">{r.name}</div>
              <small>{r.email} • {new Date(r.createdAt).toLocaleString()}</small>
            </div>
            <div className="actions">
              <button className="icon-btn" onClick={() => del(r.id)}>Remove</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
