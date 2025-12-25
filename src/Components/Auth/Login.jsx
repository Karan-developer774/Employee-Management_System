import React, { useState } from 'react'

const Login = ({handleLogin}) => {

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const submitHandler = (e)=>{
        e.preventDefault();
        handleLogin(email,password)
        setEmail('')
        setPassword('') 
    }
 
  return (
    <div 
    className='flex h-screen w-screen items-center justify-center'>
        <div 
        className='border-2  border-emerald-600 p-20 rounded-xl'>
            <form 
            onSubmit={(e)=>{
                submitHandler(e)
            }}  
            className='flex flex-col gap-4'>
                <input 
                value={email}
                onChange={(e)=>{
                    setEmail(e.target.value)
                }}
                required
                className='border-2 text-xl px-5 py-3 outline-none text-white border-emerald-600 rounded-full bg-transparent placeholder:text-gray-400' 
                type='email' 
                placeholder=' Enter email address' />
                <input 
                value={password}
                onChange={(e)=>{
                    setPassword(e.target.value)
                }}
                required
                className='border-2 text-xl px-5 py-3 outline-none text-white border-emerald-600 rounded-full bg-transparent placeholder:text-gray-400' 
                type='password' 
                placeholder=' Enter password'/>
                <button 
                className='text-xl px-5 py-3 outline-none text-white bg-emerald-600 rounded-full active:scale-95' 
                >Log in</button>
            </form>
        </div>
    </div>
  )
}

export default Login
