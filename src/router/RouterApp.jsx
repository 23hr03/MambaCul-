import { Route, Routes , BrowserRouter } from "react-router"
import { Login } from "../views/Login"
import { Home } from "../views/Home"
import { Register } from "../views/Register"
import { Dashboard } from "../views/Dashboard"
import { NotFound } from "../views/NotFound"


const RouterApp = () =>{

    return(
        <BrowserRouter>
            <Routes>
                <Route path="/login" element={<Login/>}/>
                <Route path="/home" element={<Home/>}/>
                <Route path="/register" element={<Register/>}/>
                <Route path="/dashboard" element={<Dashboard/>}/>
                <Route path="*" element={<NotFound/>}/>
            </Routes>
        </BrowserRouter>
    )


}

export {RouterApp}