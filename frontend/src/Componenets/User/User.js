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
      <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition duration-300 p-6 border border-gray-200">

  {/* Profile Icon */}
  <div className="flex justify-center">
    <div className="w-20 h-20 rounded-full bg-blue-600 text-white flex items-center justify-center text-3xl font-bold">
      {name.charAt(0).toUpperCase()}
    </div>
  </div>

  {/* User Name */}
  <h2 className="text-2xl font-bold text-center text-gray-800 mt-4">
    {name}
  </h2>

  <p className="text-center text-gray-500 mb-6">
    Registered User
  </p>

  {/* User Details */}
  <div className="space-y-3 text-gray-700">

    <div className="flex justify-between border-b pb-2">
      <span className="font-semibold">🆔 ID</span>
      <span>{_id}</span>
    </div>

    <div className="border-b pb-3">
    <p className="font-semibold text-gray-700 flex items-center gap-2 mb-1">
        📧 Email
    </p>

    <p className="text-gray-600 break-words text-sm">
        {email}
    </p>
    </div>

    <div className="flex justify-between border-b pb-2">
      <span className="font-semibold">🎂 Age</span>
      <span>{age}</span>
    </div>

    <div className="flex justify-between">
      <span className="font-semibold">🏠 Address</span>
      <span>{adress}</span>
    </div>

  </div>

  {/* Buttons */}
  <div className="flex justify-center gap-4 mt-6">

    <Link
      to={`/updateuser/${_id}`}
      className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg shadow-md transition duration-300"
    >
      ✏️ Update
    </Link>

    <button
      onClick={deleteHandler}
      className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg shadow-md transition duration-300"
    >
      🗑 Delete
    </button>

  </div>

</div>
    )
  }
  export default User;
