import React, { useState } from 'react'
import API from '../api/api'
import { useNavigate } from 'react-router-dom'


export default function Register(){
const [name, setName] = useState('')
const [email, setEmail] = useState('')
const [password, setPassword] = useState('')
const navigate = useNavigate()


const handleRegister = async (e)=>{
e.preventDefault()
try{
await API.post('/users/register', { name, email, password })
alert('Registered. Check your email (if enabled) and login')
navigate('/login')
}catch(err){
alert(err?.response?.data?.message || 'Registration failed')
}
}


return (
<form onSubmit={handleRegister} className="max-w-md mx-auto bg-white p-6 rounded shadow space-y-4">
<h2 className="text-xl font-bold">Register</h2>
<input required value={name} onChange={(e)=>setName(e.target.value)} placeholder="Name" className="w-full border p-2 rounded" />
<input required value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="Email" className="w-full border p-2 rounded" />
<input required type="password" value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="Password" className="w-full border p-2 rounded" />
<div className="flex justify-end">
<button className="w-full py-3 rounded-lg bg-gradient-to-r from-green-400 to-green-600 text-white font-semibold shadow-md hover:from-green-600 hover:to-green-400 active:scale-95 transition-all duration-200"
        >
    Register</button>
</div>
</form>
)
}