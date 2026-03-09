import React, { useEffect, useState } from "react";
import "./userlist.css";

function UserList(){

const [users,setUsers] = useState([]);
const [loading,setLoading] = useState(true);

useEffect(()=>{

fetch("https://jsonplaceholder.typicode.com/users")
.then(response => response.json())
.then(data=>{
setUsers(data);
setLoading(false);
});

},[]);

return(

<div className="userlist-container">

<h2 className="userlist-title">User List</h2>

{loading ? (

<div className="userlist-spinner"></div>

) : (

<ul className="userlist-grid">

{users.map(user=>(
<li key={user.id} className="userlist-card">
{user.name}
</li>
))}

</ul>

)}

</div>

);

}

export default UserList;