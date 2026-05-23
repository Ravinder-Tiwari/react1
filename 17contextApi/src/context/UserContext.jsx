import React, { createContext } from 'react';


export const UserDataContext = createContext();


const UserContext = (props) => {
    const user = `Sarthak`
    console.log(props.children)
    return (
    <UserDataContext.Provider  value={user}>
        {props.children} 
    </UserDataContext.Provider>
  );
};

export  default UserContext;