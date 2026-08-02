  import React from 'react';
  import {Routes, Route} from "react-router-dom";
  import './App.css';
  import Home from "./Componenets/Home/Home";
  import AddUser from "./Componenets/AddUsers/AddUser";
  import Users from "./Componenets/UserDetails/Users";
  import Updateuser from "./Componenets/Updateuser/Updateuser";
  import Register from './Componenets/Register/Register';
  import Login from './Componenets/Login/Login';
  import ContactUs from './Componenets/ContactUs/ContactUs';
  import SendPdf from './Componenets/SendPdf/SendPdf';
  import ProtectedRoute from "./Componenets/ProtectedRoute";

  function App() {                                       //Typig Js code in React is similar to typing in JavaScript, but with some differences. In React, we use JSX (JavaScript XML) to define the structure of our components. JSX allows us to write HTML-like syntax within our JavaScript code, making it easier to create and manage UI components.
    return (                                //typing Html code in React is done using JSX, which allows us to write HTML-like syntax within our JavaScript code. This makes it easier to create and manage UI components. In the return statement of a React component, we can include HTML elements, such as divs, headings, paragraphs, and more, to define the structure of our component's output.
      <div className="App">
        <React.Fragment>
          <Routes>

            {/* Public Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/regi" element={<Register />} />

            {/* Protected Routes */}
            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <Home />
                </ProtectedRoute>
              }
            />

            <Route
              path="/mainhome"
              element={
                <ProtectedRoute>
                  <Home />
                </ProtectedRoute>
              }
            />

            <Route
              path="/adduser"
              element={
                <ProtectedRoute>
                  <AddUser />
                </ProtectedRoute>
              }
            />

            <Route
              path="/userdetails"
              element={
                <ProtectedRoute>
                  <Users />
                </ProtectedRoute>
              }
            />

            <Route
              path="/updateuser/:id"
              element={
                <ProtectedRoute>
                  <Updateuser />
                </ProtectedRoute>
              }
            />

            <Route
              path="/contact"
              element={
                <ProtectedRoute>
                  <ContactUs />
                </ProtectedRoute>
              }
            />

            <Route
              path="/sendpdf"
              element={
                <ProtectedRoute>
                  <SendPdf />
                </ProtectedRoute>
              }
            />

        </Routes>
        </React.Fragment>
      </div>
    );
  }

  export default App;
