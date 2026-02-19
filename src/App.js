import './App.css';
import { useState , useEffect } from "react";
import axios from "axios";
import UserList from './Components/UserList';

function App() {
  const [listOfUser , setListOfUser] = useState([]);
    useEffect(
      ()=>{
        const fetchUsers = async ()=>{
          try{
            const data = await axios.get('https://jsonplaceholder.typicode.com/users');
            setListOfUser(data.data);
          }catch(e){
            console.error(e);
          }
        }
        fetchUsers()
      },[]
    );
  return (
    <div className="App">
      <UserList users={listOfUser}/>
    </div>
  );
}

export default App;
