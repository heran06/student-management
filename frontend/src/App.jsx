import { useEffect, useState } from 'react'
import axios from "axios";
import "./App.css";

function App() {

  const[name,setName] = useState("");
  const[age,setAge]= useState("");
  const[department,setDepartment]=useState("");
  const[students,setStudents] = useState([]);
  const[editId,setEditId] = useState(null);

  const addStudent = async () =>{
    try{
      if(editId){
      await axios.put(`http://localhost:5000/students/${editId}`,{
        name,age,department,
      });
      setEditId(null);
      }else{
        await axios.post("http://localhost:5000/students", {
          name,age,department});
        }
        fetchStudents();
      setName("");
      setAge("");
      setDepartment("");
      fetchStudents();
    }catch(error){
      console.log(error);
    }

  };

  const fetchStudents = async () =>{
    try{
      const response = await axios.get("http://localhost:5000/students");
      setStudents(response.data);
    }catch(error){
      console.log(error);
    }
  }
  useEffect(() => {
    fetchStudents();
  },[]);

  const deleteStudent = async(id)=>{
    try{
      await axios.delete(`http://localhost:5000/students/${id}`);
      fetchStudents();
    }catch(error){
      console.log(error);
    }
  }

  return (
    <div className="container">
      <h1>Student Management System</h1>

      <input 
        type="text"
        placeholder="Enter Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type ="number"
        placeholder="Enter age"
        value={age}
        onChange={(e)=> setAge(e.target.value)}
      />

      <input
        type="text"
        placeholder="Enter Department"
        value={department}
        onChange={(e)=> setDepartment(e.target.value)}
      />


      <button className="add-btn" onClick={addStudent}>
        {editId ? "Update Student" : "Add Student"}
      </button>

      <h2> 📝Students List</h2>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Age</th>
            <th>Department</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {students.map((student) => (
            <tr key={student._id}>
              <td>{student.name}</td>
              <td>{student.age}</td>
              <td>{student.department}</td>
              <td>
                <button
                className='edit-btn'
                onClick = {() => {
                  setEditId(student._id);
            setName(student.name);
            setAge(student.age);
            setDepartment(student.department);
          }}>
            Edit
          </button>
          <button className = "delete-btn"onClick={()=> deleteStudent(student._id)}>
            Delete
          </button>
                
              </td>

            </tr>
          ))}
        </tbody>
      </table>
      </div>
  );
}

export default App;
