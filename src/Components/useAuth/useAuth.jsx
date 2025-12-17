import React, { useContext } from 'react';
import { AuthContext } from '../AuthContex/AuthContex';

const useAuth = () => {

  const useAuth = useContext(AuthContext) 
    return useAuth;
};

export default useAuth;