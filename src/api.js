const key=import.meta.env.VITE_FIREBASE_API_KEY;
const base=(import.meta.env.VITE_FIREBASE_DATABASE_URL||'').replace(/\/$/,'');
async function parse(r){const d=await r.json();if(!r.ok)throw new Error(d.error?.message||d.error||'Request failed');return d;}
export async function login(email,password){const d=await parse(await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${key}`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email,password,returnSecureToken:true})}));if(await request(`admins/${d.localId}`,d.idToken)!==true)throw new Error('Access denied: administrator role not found.');return {email:d.email,token:d.idToken,expires:Date.now()+Number(d.expiresIn)*1000};}
export async function request(path,token,method='GET',body){if(!base||!key)throw new Error('Configure your .env file first.');return parse(await fetch(`${base}/${path}.json?auth=${encodeURIComponent(token)}`,{method,headers:{'Content-Type':'application/json'},...(body===undefined?{}:{body:JSON.stringify(body)})}));}
export const list=async(path,token)=>Object.entries(await request(path,token)||{}).map(([id,v])=>({...v,id}));
