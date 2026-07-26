  import React from 'react'
  import { Link } from 'react-router-dom';
  import axios from 'axios';
  import {useNavigate } from 'react-router-dom';

  function User(props) {
    const {_id,name,email,age,adress} = props.user;
    const history = useNavigate();
    const deleteHandler = async (e) =>{
      e.preventDefault();
      await axios .delete (`http://localhost:5000/users/${_id}`)
      .then (res => res.data)
      .then (() =>history("/"))
      .then (() => history("/userdetails"))
      window.location.reload();
    }
    return (
      <div>
        <br></br>
        <h1 className="font-semibold"> user display</h1>
        <br></br>
        <p className="font-bold">ID: {_id}</p>
        <p className="font-bold">Name: {name}</p>
        <p className="font-bold">Email: {email}</p>
        <p className="font-bold">Age: {age}</p>
        <p className="font-bold">Address: {adress}</p>
        <Link to ={`/updateuser/${_id}`} className="bg-blue-500 text-white px-3 py-1 rounded">Update</Link>
        <button onClick={deleteHandler} className="bg-red-500 text-white px-3 py-1 rounded">Delete</button>
      </div>
    )
  }
  export default User;
