import "bootstrap/dist/css/bootstrap.min.css";

import Login from "./component/login";
//import Todo from "./component/Todo";
import { Routes, Route } from "react-router-dom";
import Dashbord from './component/pages/dashbord'
import Add from './component/pages/addtodo'



function app() {
  return <div className="app">
    <Routes>
      <Route path="/" element={<Login/>}   />
      <Route path="/addtodo" element={<Add/>}   />
      <Route path="/dashbord" element={<Dashbord/>}   />
      {/* <Route path="/" element={<Login/>}>
      <Route path="/addtodo" element={<Add/>}   />
      <Route path="/dashbord" element={<Dashbord/>}   /> */}
      {/* </Route> */}
      
    </Routes>
    
  </div> ;
}

export default app;
