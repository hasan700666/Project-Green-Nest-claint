import React, { use } from 'react';
import { Navigate, useLocation } from 'react-router';
import { AuthContext } from '../Context/AuthContext/AuthContext';

const PrivateRouter = ({children}) => {

    const location= useLocation()

    //console.log(location.pathname);
    

    const {user,looding} = use(AuthContext)

    if(looding){
        return <div className='h-[100vh] flex justify-center items-center'><span className="loading loading-infinity size-20"></span></div>
    }

    if(user){
        return children
    }
    

    return <Navigate state={location.pathname} to="/login">

    </Navigate>;
};

export default PrivateRouter;