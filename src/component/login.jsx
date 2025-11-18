import "bootstrap/dist/css/bootstrap.min.css";
import "./style/login.css";
import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
function Login() {
  const Navigate = useNavigate();
  const [pass_user, setpass_user] = useState({
    pass: "",
    user: "",
  }); 
const [fals, setfals]=useState({
  message:"",
  button:"",
})
  const handlechange = (event) => {
    const { name, value } = event.target;

    setpass_user({ ...pass_user, [name]: value });
  };

  const handlesubmit = (event) => {
    event.preventDefault();

    const user = pass_user.user;
    const passe = pass_user.pass;
    // constuse pass = pass_user.pass;
    fetch("http://localhost/testphp/api.php", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        user: user,
        pass: passe,
      }),
    })
      .then((res) => console.log(res) )
      .then((data) => {
        console.log(data);

        if (data.status === 200) {
          Navigate("/dashbord");
        } else {
          Navigate("/");
          setfals({message:"mot de passe invalide", button:"x"})
        }
        
        return 1;
        
      });
    // const user = pass_user.user;
    setpass_user({
      pass: "",
      user: "",
    });
  };

  return (
    <div className="container">
      <div className="div1">
        
      <h1 className="pt-4">LOGIN</h1>

    <form
        action="submit"
        className="form-control row pt-5 "
        onSubmit={handlesubmit}
      >
      <div>{fals.message} <button onClick={()=>setfals({message:"",button:""})}>{fals.button} </button></div> 
        <p>username</p>

        <input
          name="user"
          value={pass_user.user}
          type="text"
          placeholder="username"
          className="pt-2 col-md-4 "
          onChange={handlechange}
        />
       <p></p>
     
         <p>password</p>

        <input
          name="pass"
          value={pass_user.pass}
          type="password"
          placeholder="*****"
          className="pt-2 col-md-4 "
          onChange={handlechange}
        />
        <p></p>
      

       
        <button className="btn btn-primary"> se connecter</button>
      </form>
      </div>
  
    </div>
  );
}

export default Login;
