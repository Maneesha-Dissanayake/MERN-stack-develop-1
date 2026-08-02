import react, { useState, useEffect } from 'react';
import Nav from '../Nav/nav';
import axios from 'axios';
import User from '../User/User';
import {useReactToPrint} from 'react-to-print';
import { useRef } from 'react';


const url = "http://localhost:5000/users";

const fetchhandler = async () => {
  return await axios.get(url).then((res) => res.data);
};

function Users() {
  const [users, setUsers]= useState([]);
  useEffect(() => {
    fetchhandler().then((data) => setUsers(data.users));
  }, []);

  const ComponentsRef = useRef();
  const handleprint = useReactToPrint({
    contentRef: ComponentsRef,
    documentTitle: 'User Details',
    onAfterPrint: () => alert('print success'),

  })
  const [serachQuery, setSearchQuery] = useState('');
  const [noResults, setNoResults] = useState(false);

  const handleSearch = () => {
    fetchhandler().then((data) => {
      const filteredUsers = data.users.filter((user) =>
        Object.values(user).some((field) =>
          field.toString().toLowerCase().includes(serachQuery.toLowerCase())
        ))
        setUsers(filteredUsers);
        setNoResults(filteredUsers.length === 0);
    });
  };


  return (
  <div className="min-h-screen bg-gray-100">
    <Nav />

    <div className="max-w-6xl mx-auto py-10 px-6">

      {/* Title */}
      <div className="text-center mb-10">
        <h1 className="text-5xl font-bold text-blue-700">
          User Details
        </h1>
        <p className="text-gray-500 mt-2">
          View, Search and Print Registered Users
        </p>
      </div>

      {/* Search Card */}
      <div className="bg-white shadow-xl rounded-2xl p-6 mb-8">

        <div className="flex flex-col md:flex-row gap-4 justify-center items-center">

          <input
            onChange={(e) => setSearchQuery(e.target.value)}
            type="text"
            name="search"
            placeholder="🔍 Search users..."
            className="w-full md:w-96 border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button
            onClick={handleSearch}
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold shadow-md transition duration-300"
          >
            Search
          </button>

        </div>

      </div>

      {/* User List */}
      <div className="bg-white shadow-xl rounded-2xl p-6">

        {noResults ? (
          <div className="text-center py-10">
            <p className="text-red-500 text-xl font-semibold">
              No results found
            </p>
          </div>
        ) : (
          <div
            ref={ComponentsRef}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {users &&
              users.map((user, i) => (
                <div
                  key={i}
                  className="bg-gray-50 rounded-xl shadow-md hover:shadow-xl transition duration-300 p-4"
                >
                  <User user={user} />
                </div>
              ))}
          </div>
        )}

      </div>

      {/* Print Button */}
      <div className="flex justify-center mt-8">
        <button
          onClick={handleprint}
          className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg shadow-lg font-semibold transition duration-300"
        >
          🖨 Print Users
        </button>
      </div>

    </div>
  </div>
);
}
export default Users;
