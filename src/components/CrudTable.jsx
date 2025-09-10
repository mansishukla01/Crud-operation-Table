import React, { useState} from "react";

function CrudTable() {
  
  const [users, setUsers] = useState([
    { id: 1, firstName: "Mansi", lastName: "Shukla" },
    { id: 2, firstName: "Raghav", lastName: "Dubey" },
  ]);
  const [form, setForm] = useState({ firstName: "", lastName: "" });
  const [editId, setEditId] = useState(null);

  
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  
  const handleAdd = () => {
    if (!form.firstName || !form.lastName) {
      alert("Please fill all fields");
      return;
    }
    setUsers([...users, { id: Date.now(), ...form }]);
    setForm({ firstName: "", lastName: "" });
  };

  
  const handleEdit = (id) => {
    const user = users.find((u) => u.id === id);
    setForm({ firstName: user.firstName, lastName: user.lastName });
    setEditId(id);
  };

  
  const handleUpdate = () => {
    setUsers(
      users.map((u) =>
        u.id === editId ? { ...u, firstName: form.firstName, lastName: form.lastName } : u
      )
    );
    setForm({ firstName: "", lastName: "" });
    setEditId(null);
  };

  const handleDelete = (id) => {
    setUsers(users.filter((u) => u.id !== id));
  };

  return (
    <div style={{ padding: "20px", background: "#fff8e7",fontSize: "18px",width:"100%",height:"800px"}}>
      <h2>CRUD Operation Table</h2>

  <input type="text" name="firstName" placeholder="Enter Name" value={form.firstName} onChange={handleChange}
  style={{backgroundColor:"#fdf2f8"}}/>
  <input type="text" name="lastName" placeholder="Enter last Name" value={form.lastName} onChange={handleChange}
   style={{backgroundColor:"#fdf2f8"}}/>
       {editId ? (
        <button onClick={handleUpdate}>Update</button>) : (
        <button onClick={handleAdd}>Add</button>
      )}

      
      <table border="1" style={{ marginTop: "20px", width: "100%" }}>
        <thead>
          <tr>
            <th>id</th>
            <th>FirstName</th>
            <th>LastName</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.firstName}</td>
              <td>{u.lastName}</td>
              <td>
                <button onClick={() => handleEdit(u.id)}>Edit</button>
                <button onClick={() => handleDelete(u.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default CrudTable

