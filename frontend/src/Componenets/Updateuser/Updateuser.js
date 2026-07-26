import React from 'react'
import axios from 'axios';
import {useParams } from 'react-router-dom';
import {useNavigate } from 'react-router-dom';
import { useState,useEffect } from 'react';
import Nav from '../Nav/nav';
import { Link } from 'react-router-dom';

function Updateuser() {
    const [inputs, setInput] = useState({});
    const history = useNavigate();
    const id = useParams().id;

    useEffect(() => {
        const fetchHandler = async () => {
            await axios.get(`http://localhost:5000/users/${id}`)
            .then(res => res.data)
            .then(data => setInput(data.users));
        };
        fetchHandler();
    }, [id]);  
    const sendRequest = async () => {
        await axios.put(`http://localhost:5000/users/${id}`, {
            name: String(inputs.name),
            email: String(inputs.email),
            age: Number(inputs.age),
            adress: String(inputs.adress),
        }).then(res => res.data);
    }
    const handleChange = (e) => {
    setInput((prevState) => ({ 
      ...prevState, 
      [e.target.name]: e.target.value 
    }));
  };
    const handleSubmit = async (e) => {
        e.preventDefault();
        console.log(inputs);
        sendRequest().then(() => history("/userdetails"))
    };


  return (
    <div>
        <Nav/>
          <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <div className="w-full max-w-md bg-white p-8 rounded-lg shadow-md">
              <h2 className="text-2xl font-bold text-center mb-6">User Form</h2>

              <form className="space-y-4" onSubmit={handleSubmit}>
                {/* Name */}
                <div>
                  <label className="block mb-1 font-medium">Name</label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                    value={inputs.name}
                    onChange={handleChange}
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block mb-1 font-medium">Email</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                    value={inputs.email}
                    onChange={handleChange}
                  />
                </div>

                {/* Age */}
                <div>
                  <label className="block mb-1 font-medium">Age</label>
                  <input
                    type="number"
                    name="age"
                    placeholder="Enter your age"
                    className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                    value={inputs.age}
                    onChange={handleChange}
                  />
                </div>

                {/* Address */}
                <div>
                  <label className="block mb-1 font-medium">Address</label>
                  <textarea
                    name="adress"
                    placeholder="Enter your address"
                    rows="3"
                    className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                    value={inputs.adress}
                    onChange={handleChange}
                  ></textarea>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition"
                >
                  Submit
                </button>
              </form>
            </div>
          </div>

      
    </div>
  )
}

export default Updateuser
