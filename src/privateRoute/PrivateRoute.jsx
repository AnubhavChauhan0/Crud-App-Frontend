import { Navigate } from "react-router-dom";

const PrivateRoute = (porps) => {
    let token = sessionStorage.getItem("accesstoken");
    console.log(token); 
    
    
    return token ? porps.children : <Navigate to='/'/> 
}

export default PrivateRoute