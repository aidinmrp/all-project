"use client";

import { me } from "@/actions/auth";
import { createContext, useEffect, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null)

    const loginContext = (userData) => {
        setUser(userData)
    }
    const logoutContext = () => {
        setUser(null)
    }

    useEffect(()=>{
        const checkUserLoggedIn = async () =>{
            const data =  await me()
            if(data?.error){
                setUser(null) 
            }else{
                setUser(data?.user ) 
            }
        }

        checkUserLoggedIn()
    },[])
    return (
        <AuthContext.Provider value={{ user, loginContext , logoutContext }} >
            {children}
        </AuthContext.Provider>
    )
}

export default AuthContext;