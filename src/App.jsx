import React, { useEffect, useState } from "react";
import CourseTypes from "./components/CourseTypes";
import Courses from "./components/Courses";
import Offerings from "./components/Offerings";
import Registrations from "./components/Registrations";

import { loadData, saveData } from "./utils";

const LS_KEYS = {
  courseTypes: "sr_courseTypes_v1",
  courses: "sr_courses_v1",
  offerings: "sr_offerings_v1",
  registrations: "sr_registrations_v1",
};

const TABS = ["Course Types", "Courses", "Offerings", "Registrations"];

export default function App() {
  const [activeTab, setActiveTab] = useState(0);

  const [courseTypes, setCourseTypes] = useState(() =>
    loadData(LS_KEYS.courseTypes, [])
  );
  const [courses, setCourses] = useState(() => loadData(LS_KEYS.courses, []));
  const [offerings, setOfferings] = useState(() =>
    loadData(LS_KEYS.offerings, [])
  );
  const [registrations, setRegistrations] = useState(() =>
    loadData(LS_KEYS.registrations, [])
  );

  // persist on change
  useEffect(() => saveData(LS_KEYS.courseTypes, courseTypes), [courseTypes]);
  useEffect(() => saveData(LS_KEYS.courses, courses), [courses]);
  useEffect(() => saveData(LS_KEYS.offerings, offerings), [offerings]);
  useEffect(() => saveData(LS_KEYS.registrations, registrations), [registrations]);

  // Helpers to pass down as handlers
  return (
    <div className="app">
      <div className="header">
        <div>
          <div className="title"><center>STUDENT REGISTRATION SYSTEM</center></div>
          {/* <div className="note">Frontend-only demo with local persistence (localStorage).</div> */}
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontSize: 12, color: "#6b7280" }}>
            {/* Data saved locally. Use Git + GitHub and deploy (see instructions below). */}
          </div>
        </div>
      </div>

      <div className="tabs">
        {TABS.map((t, i) => (
          <div
            key={t}
            className={`tab ${activeTab === i ? "active" : ""}`}
            onClick={() => setActiveTab(i)}
          >
            {t}
          </div>
        ))}
      </div>

      {activeTab === 0 && (
        <CourseTypes
          courseTypes={courseTypes}
          setCourseTypes={setCourseTypes}
        />
      )}

      {activeTab === 1 && (
        <Courses
          courses={courses}
          setCourses={setCourses}
        />
      )}

      {activeTab === 2 && (
        <Offerings
          courses={courses}
          courseTypes={courseTypes}
          offerings={offerings}
          setOfferings={setOfferings}
          registrations={registrations}
        />
      )}

      {activeTab === 3 && (
        <Registrations
          offerings={offerings}
          registrations={registrations}
          setRegistrations={setRegistrations}
          courses={courses}
          courseTypes={courseTypes}
        />
      )}

      <div style={{ marginTop: 16, fontSize: 13, color: "#374151" }}>
        Tip: add some Course Types (e.g., Individual, Group), then Courses (English,
        Hindi...), then create Offerings (e.g., Individual-English), then register students.
      </div>
    </div>
  );
}
