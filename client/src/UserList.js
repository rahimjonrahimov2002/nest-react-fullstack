import React, {useEffect, useState} from "react";
import { getUsers } from "./api";


function UserList() {
    const [users, setUsers] = useState([]);

    useEffect(() => {
        getUsers().then(setUsers);
    }, []);

    return (
        <div>
            <h2>User List</h2>
            <ul>
                {Array.isArray(users) && users.map(user=> (
                    <li key={user.id}>{user.name}| Age: {user.age} | (ID: {user.id}) | bio: {user.bio} </li>
                ))}
            </ul>
        </div>
    )

}



export default UserList;