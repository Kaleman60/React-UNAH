import React from "react";
import { defineConfig } from "vite";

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