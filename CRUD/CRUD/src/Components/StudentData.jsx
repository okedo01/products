import React, { useState } from 'react'

const StudentData = ({ student, students, setStudents, editStudent }) => {

    //Delete a student
    const deleteStudent = (id) => {
        console.log(id);
        const filteredStudent = students.filter((student) => student.id !== id);
        setStudents(filteredStudent);
    }

    return (
        <div>
            <div className='student'>
                <h2>{student.name}</h2>
                <p>{student.email}</p>
                <p>{student.course}</p>
                <button onClick={() => deleteStudent(student.id)}>Delete</button>
                <button onClick={() => editStudent(student)}>Edit</button>
            </div>
        </div>
    )
}

export default StudentData