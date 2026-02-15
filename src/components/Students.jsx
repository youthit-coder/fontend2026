import { useEffect, useState } from "react";
import PaymentButton from "./PaymentButton"; // Import your PaymentButton component

function Students() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [studentClass, setStudentClass] = useState("");

  // Fetch students on component mount
  useEffect(() => {
    fetch("http://localhost:5000/api/students")
      .then((res) => res.json())
      .then((data) => setStudents(data))
      .catch((err) => console.log(err));
  }, []);

  // Add new student
  const handleAddStudent = (e) => {
    e.preventDefault();
    if (!name || !age || !studentClass || Number(age) <= 0) return;

    fetch("http://localhost:5000/api/students", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, age: Number(age), class: studentClass }),
    })
      .then((res) => res.json())
      .then((newStudent) => {
        setStudents([...students, newStudent]);
        setName("");
        setAge("");
        setStudentClass("");
      })
      .catch((err) => console.log(err));
  };

  // Student-wise payment (optional if using PaymentButton component)
  const handlePayment = async (student) => {
    try {
      const res = await fetch("http://localhost:5000/api/bkash/create-payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          amount: 100, // student-specific amount
          studentId: student._id 
        }),
      });
      const data = await res.json();

      // Redirect to bKash payment page
      window.location.href = data.bkashURL;
    } catch (err) {
      console.log("Payment error:", err);
    }
  };

  return (
    <div>
      <h1>Students List</h1>

      <form onSubmit={handleAddStudent}>
        <input
          type="text"
          value={name}
          placeholder="Enter student name"
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="number"
          value={age}
          placeholder="Enter student age"
          onChange={(e) => setAge(e.target.value)}
        />
        <input
          type="text"
          value={studentClass}
          placeholder="Enter student class"
          onChange={(e) => setStudentClass(e.target.value)}
        />
        <button type="submit">Add Student</button>
      </form>

      {students.length === 0 ? (
        <p>No students found</p>
      ) : (
        <ul>
          {students.map((s) => (
            <li key={s._id}>
              {s.name} - {s.age} years - Class {s.class} &nbsp;

              {/* Option 1: Simple redirect payment button */}
              {/* <button onClick={() => handlePayment(s)}>Pay with bKash</button> */}

              {/* Option 2: Using PaymentButton component (if you implemented bKash popup) */}
           
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Students;
