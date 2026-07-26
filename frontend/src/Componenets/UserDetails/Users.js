import react, { useState, useEffect } from 'react';
import Nav from '../Nav/nav';
import axios from 'axios';
import User from '../User/User';


const url = "http://Localhost:5000/users";

const fetchhandler = async () => {
  return await axios.get(url).then((res) => res.data);
};

function Users() {
  const [users, setUsers]= useState([]);
  useEffect(() => {
    fetchhandler().then((data) => setUsers(data.users));
  }, []);


  return (
    <div>
        <Nav/>
      <h1 className='text-3xl font-bold underline'>User Details Display page</h1>
      <div>
        {users && users.map((user, i) => (
          <div key={i}>
            <User user = {user}/>
          </div>
        ))}
      </div>
    </div>
  )
}
export default Users;
