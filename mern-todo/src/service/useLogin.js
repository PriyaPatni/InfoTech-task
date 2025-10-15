"use client";
import { useContext } from "react";
import { loginAPI } from "./apiEndpoint";
import { AppContext } from "./helper/AppContext";
import { useRouter } from "next/navigation";

const LOCAL_KEY = "demo_auth";

  export const uselogin=()=>{
    const {store, setStore} = useContext(AppContext);
    const router = useRouter()
  const login = async ({ username, password }) => {
    try{
    const res = await loginAPI(username, password);
    const data = res.data;
if(data?.accessToken){
        setStore(prev=>({
        ...prev,
        login:{
          ...data,
          error:{}
        }
        
    }))


      localStorage.setItem(
        LOCAL_KEY,
        JSON.stringify(data.accessToken)
      );
 
    router.push("/todos");
}else{
    setStore(prev=>({
        ...prev,
         login:{
          ...prev.login,
          error:{
            message:"Login Failed"
          }
        }
    }))
    localStorage.removeItem(LOCAL_KEY);
}
    }catch(err){
            setStore(prev=>({
        ...prev,
        login:{
          ...prev.login,
        error:{
            message:err?.response?.data?.message || 'Something went wrong. Please try again.'
        }
      }
    }))
     localStorage.removeItem(LOCAL_KEY);
    }
  };

    const logout = () => {
        setStore(prev=>({
        ...prev,
        login:{}
    }))
    localStorage.removeItem(LOCAL_KEY);
  };
  return{login, logout}
}