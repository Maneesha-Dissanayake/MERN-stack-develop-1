import React from 'react'
import Nav from '../Nav/nav'
import {useNavigate} from 'react-router-dom'
import { useState } from 'react';
import axios from 'axios';

function Login() {
    const history = useNavigate();
      const [User,setUser] = useState({
        email:"",
        password:"",
      });
        const handleinputchange = (e) => {
            const {name,value} = e.target;
            setUser((prevState) => ({...prevState, [name]: value }));
        };

      const handleSubmit = async (e) => {
        e.preventDefault();
        try{
            const response = await sendRequest();
            if (response.status === "ok") {

            localStorage.setItem(
            "loggedUser",
            JSON.stringify(response.user)
            );

            alert("Login successful!");

            history("/mainhome");
            }else {
                alert("Login failed. Please check your credentials.");
            }
        }catch (error) {
            alert("error"+error.message);
        }
      };

      const sendRequest = async () => {
        return await axios.post("http://localhost:5000/login", {
          email: User.email,
          password: User.password,
        }).then(res => res.data);
      };

  return (
    <div>
        <Nav />
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
          <div className="w-full max-w-lg bg-white p-8 rounded-xl shadow-lg">
            <h2 className="text-3xl font-bold text-center text-green-600 mb-6">
              User Login
            </h2>

            <form className="space-y-5" onSubmit={handleSubmit}>

              {/* Email */}
              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Email Address
                </label>
                <input
                  type="text"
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

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition duration-300"
              >
                Login
              </button>
            </form>
          </div>
      </div>
    </div>
  )
}

export default Login
