  import React from 'react'
  import Nav from '../Nav/nav'
  import {useNavigate} from 'react-router-dom'
  import { useState } from 'react';
  import axios from 'axios';

  function Register() {
      const history = useNavigate();
      const [User,setUser] = useState({
        name:"",
        email:"",
        password:"",
        phone:"",
        age:""
      });
      const handleinputchange = (e) => {
        const {name,value} = e.target;
        setUser((prevState) => ({...prevState, [name]: value }));
      };
      const handleSubmit = (e) => {
        e.preventDefault();
        // Handle form submission logic here
        sendRequest().then(() => {
          alert("User registered successfully!");
          history("/login");
        }).catch((err) => {
          console.error("Error registering user:", err);
          alert("Failed to register user. Please try again.");
        });

      };
      const sendRequest = async () => {
        await axios.post("http://localhost:5000/register", {
          name: String(User.name),
          email: String(User.email),
          password: String(User.password),
          phone: String(User.phone),
          age: Number(User.age)
        }).then(res => res.data);
      };


    return (
      <div>
          <Nav />
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
          <div className="w-full max-w-lg bg-white p-8 rounded-xl shadow-lg">
            <h2 className="text-3xl font-bold text-center text-green-600 mb-6">
              User Registration
            </h2>

            <form className="space-y-5" onSubmit={handleSubmit}>
              {/* Name */}
              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={User.name}
                  onChange={handleinputchange}  
                  placeholder="Enter your full name"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={User.email}
                  onChange={handleinputchange}
                  placeholder="Enter your email"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  required
                />
              </div>

              {/* Password */}
              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Password
                </label>
                <input
                  type="Password"
                  name="password"
                  value={User.password}
                  onChange={handleinputchange}
                  placeholder="Enter your password"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  required
                />
              </div>
              {/* Age */}
              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Age
                </label>
                <input
                  type="Number"
                  name="age"
                  value={User.age}
                  onChange={handleinputchange}
                  placeholder="Enter your age"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  required
                />                
              </div>  

              {/* Address */}
              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Phone Number
                </label>
                <input
                  type="Number"
                  name="phone"
                  value={User.phone}
                  onChange={handleinputchange}
                  pattern='[0-9]{10}'
                  placeholder="Enter your phone number"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  required
                />                
              </div>


              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition duration-300"
              >
                Register
              </button>
            </form>
          </div>
      </div>
      </div>
    )
  }

  export default Register
