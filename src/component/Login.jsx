import React,{useContext,useState} from 'react'
// import useContext from Context
// import UserContextProvider from '../context/UserContextProvider'
import Context from '../context/Context';
function Login() {
    const {setUser}=useContext(Context)
    const [userName,setUserName]=useState('');
    const[password,setPassword]=useState('')
    const handleSubmit=(e)=>{
        e.preventDefault()
        setUser({userName,password})
    }
  return (
    <div>
      <input type="text" placeholder='UserName' value={userName} onChange={(e)=>setUserName(e.target.value)} />
      <input type="password" placeholder='password' value={password} onChange={(e)=>setPassword(e.target.value)} />
      <button  onClick={handleSubmit} >submit</button>

    </div>
  )
}

export default Login
