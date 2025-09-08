import React,{useContext} from 'react'
import Context from '../context/Context';
function Profile() {
    const {user}=useContext(Context);
  
    
    if(!user) return <div>plz Login</div>
    return <div> welcome {user.userName} </div>
}

export default Profile
