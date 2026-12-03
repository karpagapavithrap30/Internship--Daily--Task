
import { useState, useEffect } from "react";

function App() {

  const [students, setStudents] = useState([
    { name: "Arun", age: 20 },
    { name: "Priya", age: 19 }
  ]);

  // Save data in Local Storage
  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  // Get data from Local Storage
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("students"));

    if (data) {
      setStudents(data);
    }
  }, []);

  return (
    <div>
      <h1>Student Details</h1>

      {students.map((student, index) => (
        <div key={index}>
          <h3>Name: {student.name}</h3>
          <p>Age: {student.age}</p>
        </div>
      ))}
    </div>
  );
}

export default App;
