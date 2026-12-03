import React, { useState } from 'react'
import StudentData from './Components/StudentData'

const App = () => {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState("");

  //Create Edit States.
  const [editedId, setEditedId] = useState(null);
  const [editedName, setEditedName] = useState("");
  const [editedEmail, setEditedEmail] = useState("");
  const [editedCourse, setEditedCourse] = useState("");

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

  //Create Edit Function
  const editStudent = (student) => {
    setEditedId(student.id);
    setEditedName(student.name);
    setEditedEmail(student.email);
    setEditedCourse(student.course);
  }

  //Create update function
  const updateStudent = (e) => {
    e.preventDefault();
    const editedStudent = students.map((student) => {
      if (student.id === editedId) {
        return {
          id: student.id,
          name: editedName,
          email: editedEmail,
          course: editedCourse
        }
      }
      return student;
    })

    setStudents(editedStudent);
    setEditedId(null);
    setEditedName("");
    setEditedEmail("");
    setEditedCourse("");
  }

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

    setStudents([...students, newStudent])
  }

  return (
    <>
      <div>
        {students.map((student => (
          <div key={student.id}>
            <StudentData student={student} students={students} setStudents={setStudents} editStudent={editStudent} />
          </div>
        )))}
      </div>
      <form onSubmit={editedId === null ? addStudent : updateStudent}>
        <input type="text" value={name} onChange={(e) => setEditedName(e.target.value)} placeholder="Enter your name" />
        <input type='email' value={email} onChange={(e) => setEditedEmail(e.target.value)} placeholder="Enter your email" />
        <input type='text' value={course} onChange={(e) => setEditedCourse(e.target.value)} placeholder="Enter your course" />
        <button type="submit">{editedId === null ? "Add Student" : "Edit Student"}</button>
      </form>
    </>
  )
}

export default App