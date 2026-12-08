import React,{createContext,useContext,useState,useEffect} from 'react';
import {login,request,list} from '../api';
const AdminContext=createContext();
export const useAdmin=()=>useContext(AdminContext);
export function AdminProvider({children}){
 const [session,setSession]=useState(null);
 const [products,setProducts]=useState([]),[categories,setCategories]=useState([]),[orders,setOrders]=useState([]);
 const [error,setError]=useState(''),[busy,setBusy]=useState(false);
 function logout(){setSession(null);setProducts([]);setCategories([]);setOrders([]);setError('');}
 async function signIn(email,password){setBusy(true);setError('');try{setSession(await login(email,password));}catch(e){setError(e.message);}finally{setBusy(false);}}
 async function refresh(s=session){if(!s)return;try{const [p,c,o]=await Promise.all(['products','categories','orders'].map(path=>list(path,s.token)));setProducts(p);setCategories(c);setOrders(o);setError('');}catch(e){setError(e.message);}}
 useEffect(()=>{if(!session)return;refresh(session);const timer=setTimeout(()=>{logout();setError('Session expired. Sign in again.');},Math.max(0,session.expires-Date.now()));return()=>clearTimeout(timer);},[session]);
 async function save(path,method,body){setBusy(true);setError('');try{await request(path,session.token,method,body);await refresh();return true;}catch(e){setError(e.message);return false;}finally{setBusy(false);}}
 return <AdminContext.Provider value={{session,products,categories,orders,error,busy,signIn,logout,refresh,save}}>{children}</AdminContext.Provider>;
}
