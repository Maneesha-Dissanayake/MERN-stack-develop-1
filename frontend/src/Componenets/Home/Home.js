import React, { useEffect, useState } from "react";
import axios from "axios";
import Nav from "../Nav/nav";

function Home() {
  const [user, setUser] = useState({});
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [bmi, setBMI] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {

    const loggedUser = JSON.parse(localStorage.getItem("loggedUser"));

    if (loggedUser) {
        setUser(loggedUser);
    }

}, []);

  const calculateBMI = () => {
    if (!height || !weight) {
      alert("Please enter height and weight.");
      return;
    }

    const h = height / 100;
    const bmiValue = (weight / (h * h)).toFixed(1);

    setBMI(bmiValue);

    if (bmiValue < 18.5) {
      setStatus("Underweight 🔵");
    } else if (bmiValue < 25) {
      setStatus("Normal Weight 🟢");
    } else if (bmiValue < 30) {
      setStatus("Overweight 🟠");
    } else {
      setStatus("Obese 🔴");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-100 to-green-100">
      <Nav />

      <div className="max-w-5xl mx-auto py-10 px-4">

        <h1 className="text-4xl font-bold text-center text-blue-700 mb-2">
          Welcome {user?.name} 👋
        </h1>

        <p className="text-center text-gray-600 mb-10">
          Check your Body Mass Index (BMI)
        </p>

        <div className="grid md:grid-cols-2 gap-8">

          {/* User Details */}
          <div className="bg-white rounded-2xl shadow-xl p-8">

            <h2 className="text-2xl font-bold text-center mb-6 text-gray-700">
              User Information
            </h2>

            <div className="mb-5">
              <label className="font-semibold">Name</label>

              <input
                type="text"
                value={user?.name || ""}
                readOnly
                className="w-full mt-2 border rounded-lg p-3 bg-gray-100"
              />
            </div>

            <div className="mb-5">
              <label className="font-semibold">Age</label>

              <input
                type="number"
                value={user?.age || ""}
                readOnly
                className="w-full mt-2 border rounded-lg p-3 bg-gray-100"
              />
            </div>

            <div className="mb-5">
              <label className="font-semibold">
                Height (cm)
              </label>

              <input
                type="number"
                placeholder="Enter height"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                className="w-full mt-2 border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <div className="mb-6">
              <label className="font-semibold">
                Weight (kg)
              </label>

              <input
                type="number"
                placeholder="Enter weight"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                className="w-full mt-2 border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <button
              onClick={calculateBMI}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition"
            >
              Calculate BMI
            </button>

          </div>

          {/* Result Card */}
          <div className="bg-white rounded-2xl shadow-xl p-8 flex flex-col justify-center">

            <h2 className="text-2xl font-bold text-center text-gray-700 mb-8">
              BMI Result
            </h2>

            {bmi ? (
              <>

                <div className="text-center">

                  <h1 className="text-6xl font-bold text-green-600">
                    {bmi}
                  </h1>

                  <p className="text-2xl mt-5 font-semibold">
                    {status}
                  </p>

                </div>

                <div className="mt-10 bg-gray-100 rounded-xl p-5">

                  <h3 className="font-bold text-lg mb-3">
                    BMI Categories
                  </h3>

                  <ul className="space-y-2 text-gray-700">

                    <li>🔵 Underweight : Below 18.5</li>

                    <li>🟢 Normal : 18.5 - 24.9</li>

                    <li>🟠 Overweight : 25 - 29.9</li>

                    <li>🔴 Obese : 30 or above</li>

                  </ul>

                </div>

              </>
            ) : (
              <div className="text-center text-gray-500">
                <p className="text-xl">
                  Enter your height and weight to calculate your BMI.
                </p>
              </div>
            )}

          </div>

        </div>

      </div>
    </div>
  );
}

export default Home;