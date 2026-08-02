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

  function App() {                                       //Typig Js code in React is similar to typing in JavaScript, but with some differences. In React, we use JSX (JavaScript XML) to define the structure of our components. JSX allows us to write HTML-like syntax within our JavaScript code, making it easier to create and manage UI components.
    return (                                //typing Html code in React is done using JSX, which allows us to write HTML-like syntax within our JavaScript code. This makes it easier to create and manage UI components. In the return statement of a React component, we can include HTML elements, such as divs, headings, paragraphs, and more, to define the structure of our component's output.
      <div className="App">
        <React.Fragment>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/mainhome" element={<Home />} />
            <Route path="/adduser" element={<AddUser />} />
            <Route path="/userdetails" element={<Users />} />
            <Route path="/updateuser/:id" element={<Updateuser />} />
            <Route path="/login" element={<Login />} />
            <Route path="/regi" element={<Register />} />
            <Route path="/contact" element={<ContactUs />} />
            <Route path="/sendpdf" element={<SendPdf />} />


          </Routes>
        </React.Fragment>
      </div>
    );
  }

  export default App;
