import axios from 'axios';
import React, { useState ,useEffect} from 'react';
import './Create.css';
import close from './assets/close.jpg'

function Create() {
  const [name, setName] = useState('');
  const [phone, setphone] = useState();
  const [mail, setmail] = useState('');
  const [editingUser, setEditingUser] = useState(null); // current user to edit
  const [alldata,setalldata]=useState([]);
  const [showPopup, setShowPopup] = useState(false);
  const [showedit,setshowedit]=useState(false);
  const handleOpen = () => setShowPopup(true);
  const handleClose = () => setShowPopup(false);
  
 const fetchuser= async ()=>{
   const res= await axios.get("http://localhost:8080/api/users")
setalldata(res.data);
  }

  const handleClick = (e) => {
    e.preventDefault(); 


   setShowPopup(false);
      const std = { name,phone,mail };

      fetch("http://localhost:8080/api/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(std),
      })
        .then(() => {
          console.log("New user added");
          fetchuser();
          alert("User created successfully!");
        })
        .catch((err) => console.error("Error:", err));
   
  };
  const handleedit= async (user)=>
  {
    setEditingUser(user);
    setName(user.name);
    setphone(user.phone);
    setmail(user.mail);
    setshowedit(true);
     
  
  }
  const handlesubmit= async ()=>{
    const data={name,phone,mail};
    try{
      await axios.put(`http://localhost:8080/api/users/${editingUser.id}`,data);
    alert("user edit successfuly");
    }
    catch(err){
console.error("error edit user:",err);
    }
     setEditingUser(null);
      setName(null);
      setphone(null);
      setmail(null);
    setshowedit(false);
    fetchuser();
     
  }

  const handleDelete =async (id) => {

    try {
    await axios.delete(`http://localhost:8080/api/users/${id}`);
    alert("User deleted");
    fetchuser(); // Refresh table
  } catch (err) {
    console.error("Error deleting user:", err);
  } 
  };
useEffect(() => {
  fetchuser();
}, []);
  return (
    <>
    {showPopup && (
      <div className='popup'>
      <div className="box">
      <img src={close} className='close' onClick={()=>{setShowPopup(false); setName(''); setmail(''); setphone('');}} ></img>
        <h2 className="name">Name</h2>
        <input
          placeholder="Enter name"
          className="iname"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <h2 className="user">Mobile Number</h2>
        <input
          placeholder="Enter phone number"
          type='digit'
          className="iuser"
          value={phone}
          onChange={(e) => setphone(e.target.value)}
        />

        <h2 className="pass">Mail ID</h2>
        <input
          placeholder="enter mail"
          className="ipass"
          value={mail}
          onChange={(e) => setmail(e.target.value)}
        />
       
      

        <button className="login" onClick={handleClick}>
          Submit
        </button>
      </div>
      </div>)}



       {showedit && (
      <div className='popup'>
      <div className="box">
         <img src={close} className='close' onClick={()=>{setshowedit(false); setName(''); setmail(''); setphone('');}}    ></img>
        <h2 className="name">Name</h2>
        <input
          placeholder="Enter name"
          className="iname"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <h2 className="user">Mobile Number</h2>
        <input
          placeholder="Enter phone number"
          type='digit'
          className="iuser"
          value={phone}
          onChange={(e) => setphone(e.target.value)}
        />

        <h2 className="pass">Mail ID</h2>
        <input
          placeholder="enter mail"
          className="ipass"
          value={mail}
          onChange={(e) => setmail(e.target.value)}
        />
       
      

        <button className="login" onClick={handlesubmit}>
          Submit
        </button>
      </div>
      </div>)}
       <div class="overflow-x:auto">
      <h2>User Table</h2>
      <table border='1px solid black' cellPadding="10" className='tablebox'  border-collapse='collapse'>
        <thead>
          <tr>
            {/* <th>ID</th> */}
            <th>NAME</th>
            <th>Phone</th>
            <th>MAIL</th>
             <button onClick={handleOpen} className='create'>Create</button>
          </tr>
         
        </thead>
        <tbody>
          {alldata.length > 0 ? (
            alldata.map((user) => (
              <tr key={user.id}>
                {/* <td>{user.id}</td> */}
                <td>{user.name}</td>
                <td>{user.phone}</td>
               <td>{user.mail}</td>
                <button onClick={()=>handleedit(user) }className="edit">edit</button>
                <button onClick={()=>handleDelete(user.id)} className='delete'>delete</button>
              </tr>
             
            ))
          ) : (
            <tr>
              <td colSpan="4">No users found.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
    </>
  );
}

export default Create;
