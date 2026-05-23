import React, { useContext } from 'react';
import { UserDataContext } from '../context/UserContext';

const Footer = (props) => {
    const user = useContext(UserDataContext)
  return (
    <div>Footer{user}</div>
  );
};

export default Footer;