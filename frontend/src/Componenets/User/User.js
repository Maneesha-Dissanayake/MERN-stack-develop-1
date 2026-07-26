import React from 'react'

function User(props) {
  const {_id,name,email,age,adress} = props.user;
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
      <button className="bg-blue-500 text-white px-3 py-1 rounded">Update</button>
      <button className="bg-red-500 text-white px-3 py-1 rounded">Delete</button>
    </div>
  )
}
export default User;
