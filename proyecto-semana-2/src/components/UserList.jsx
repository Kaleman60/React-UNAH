import React from "react";


const UserList = ({ usuarios }) => {
    return (
        <ul>
            {usuarios.map ((usuarios) =>(
                <li key={usuarios.id}>{usuarios.name}</li>
            ))}
        </ul>
    );
};

export default UserList;