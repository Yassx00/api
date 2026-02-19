import '../App.css'
function UserCard({name,email,address}) {
  return (
        <div className='user'>
         <h3>Name : {name}</h3>
         <h3> Email :{email} </h3>
         <div>
            Address : 
            <h3>Street: {address.street} </h3>
            <h3> City :{address.city} </h3>
         </div>
       </div>
  )
}

export default UserCard