import React, { useState } from 'react'
import StudentData from './Components/StudentData'

const App = () => {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState("");

  const [students, setStudents] = useState(() => [
    {
      id: 1,
      name: "Eliah",
      email: "eliah.com",
      course: "React"
    },
    {
      id: 2,
      name: "Marvel",
      email: "marvel.com",
      course: "Vew"
    }
  ])

  const addStudent = (e) => {
    e.preventDefault();
    const newStudent = {
      id: Date.now(),
      name,
      email,
      course
    }
    setName("");
    setEmail("");
    setCourse("");

    // setStudents((prevStud) => [
    //   ...prevStud, newStudent
    // ]);

    setStudents([...students, newStudent])
  }

  return (
    <>
      <div>
        {students.map((student => (
          <div key={student.id}>
            <StudentData student={student} students={students} setStudents={setStudents} />
          </div>
        )))}
      </div>
      <form onSubmit={addStudent}>
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter your name" />
        <input type='email' value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your email" />
        <input type='text' value={course} onChange={(e) => setCourse(e.target.value)} placeholder="Enter your course" />
        <button type="submit">Add Student</button>
      </form>
    </>
  )
}

export default App