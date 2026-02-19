import UserCard from "./UserCard"


function UserList({users}) {
  return (
    <div className='user-list'>
        <h1>List Of Users</h1>
        <div className='container'>
            {
            users.map((user)=> <UserCard {...user}/>)
           }
        </div>
    </div>
  )
}

export default UserList