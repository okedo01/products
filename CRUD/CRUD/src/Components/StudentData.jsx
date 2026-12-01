import React, { useState } from 'react'

const StudentData = ({ student, students, setStudents }) => {

    const deleteStudent = (id) => {
        console.log(id);
        const filteredStudent = students.filter((student) => student.id !== id);
        setStudents(filteredStudent);
    }

    return (
        <div className='student'>
            <h2>{student.name}</h2>
            <p>{student.email}</p>
            <p>{student.course}</p>
            <button onClick={() => deleteStudent(student.id)}>Delete</button>
        </div>
    )
}

export default StudentData