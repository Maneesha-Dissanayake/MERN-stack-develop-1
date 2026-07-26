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
    <div>
        <Nav/>
      <h1 className='text-3xl font-bold underline'>User Details Display page</h1>
      <br></br>

      <div className="flex gap-2 mb-6 max-w-md">
        
      <input 
      onChange={(e) => setSearchQuery(e.target.value)} 
      type='text'
      name='search' 
      placeholder="Search users..." />
      <button 
          onClick={handleSearch} 
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition">
          Search
        </button>
      </div>
      {noResults ? (
        <div>
          <p className="text-red-500 font-semibold">No results found.</p>

          
        </div>

      ):(
      <div ref={ComponentsRef}>
        {users && users.map((user, i) => (
          <div key={i}>
            <User user = {user}/>
          </div>
        ))}
      </div>
      )}
      <button onClick={handleprint} className="bg-blue-500 text-white px-3 py-1 rounded">Print</button>
    </div>
  )
}
export default Users;
