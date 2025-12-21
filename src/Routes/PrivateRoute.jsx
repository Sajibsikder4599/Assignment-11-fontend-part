import React from 'react';
import useAuth from '../Components/useAuth/useAuth';
import { Navigate } from 'react-router';

const PrivateRoute = ({children}) => {
    
    const {user,loading} = useAuth()

    if(loading) return <p>Laoding...</p>

if(!user) return <Navigate to='/login'></Navigate>

return children;

};

export default PrivateRoute;