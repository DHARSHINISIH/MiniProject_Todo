import React, { useEffect , useState } from "react";
import "./Todo.css"; // 👈 CSS file for background

export default function Todo() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");  // ✅ lowercase
  const [todos, setTodos] = useState([]);
  const [error, seterror] = useState("");
  const [message, setmessage] = useState("");
  const apiUrl = "http://localhost:5000";

  const handleSubmit = () => {
    if (title.trim() !== "" && description.trim() !== "") {
      fetch(apiUrl + "/todos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description }),   // ✅ lowercase
      })
        .then((res) => res.json())   // ✅ parse response
        .then((data) => {
          setTodos([...todos, { title, description }]);
          setmessage(data.message);  // ✅ use backend message
          seterror("");
          setTitle("");
          setDescription("");
        })
        .catch(() => seterror("Unable to create a todo"));
    } else {
      seterror("Title and Description required");
    }
  };
   useEffect(()=>{
    getItems()

   },[])

   const getItems=()=>{
    fetch(apiUrl + "/todos")
    .then((res)=>res.json())
    .then((res)=>{
      setTodos(res)
    })
   }








  return (
    <>
       <div className="todo-background"> 
      <div className="row p-3 bg-dark text-light">
        <h1> Todo project with MERN Stack</h1>
      </div>
      <div className="row">
        <h3 className="text-light"> Add item</h3>
        {message && <p className="text-success">{message}</p>}
        {error && <p className="text-danger">{error}</p>}
        <div className="form-group d-flex gap-2">
          <input
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="form-control"
            type="text"
          />
          <input
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="form-control"
            type="text"
          />
          <button className="btn btn-dark" onClick={handleSubmit}>
            SUBMIT
          </button>
        </div>
        </div>
        <div className="row mt-3">
          <h3 className="text-light">Tasks</h3>
          <ul className="list-group-item d-flex justify-content-between align-items-centet bg-dark text-light">
            
            <div className="d-flex flex-column ">
            <span className="fw-bold"> Item Title</span>
            <span className="fw-bold">Item Description</span>
            </div>
            <div className="d-flex gap-2">
            <button className="btn btn-primary">Edit</button>
             <button className="btn btn-dark">Delete</button>
             </div>
            
          </ul>
        


        </div>
        <div className="row mt-3">        
          <ul className="list-group-item d-flex justify-content-between align-items-centet bg-dark text-light">
            <div className="d-flex flex-column ">
            <span className="fw-bold"> Item Title</span>
            <span className="fw-bold">Item Description</span>
            </div>
            <div className="d-flex gap-2">
            <button className="btn btn-primary">Edit</button>
             <button className="btn btn-dark">Delete</button>
             </div>
          </ul>


        </div>
        </div>
      
      
      
    </>
  );
}
