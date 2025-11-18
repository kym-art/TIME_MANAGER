import Navbar from "../Headers/Navbar";
import "bootstrap/dist/css/bootstrap.min.css";
import Todo from "../Todo";
import { useState } from "react";
function Dashbord() {
  const [todo, settodo] = useState([]);

  const handlerecharge = (event) => {
    event.preventDefault();
    fetch("http://localhost/testphp/Api.php", {
      method: "GET",
      headers: { "content-type": "application/json" },
    })
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        settodo(data);
      });
  };
  const handleclik = (id) => {
    const copytodo = [...todo];
    const todoupdate = copytodo.filter((todo) => todo.id != id);
    settodo(todoupdate);
    fetch("http://localhost/testphp/Api.php", {
      method: "DELETE",
      "content-type": "application/json",
      body: JSON.stringify({
        id: id,
      })
        .then((res) => res.json())
        .then((data) => {
          console.log(data);
        }),
    });
  };

  return (
    <div className="">
      <h1>DASHBORD</h1>
      <Navbar />
      <button className="btn btn-primary" onClick={handlerecharge}>
        recharge
      </button>
      <ul>
        <li>
          {todo.map((t) => {
            <Todo infoclick={handleclik} infotodo={t} />;
          })}{" "}
        </li>
      </ul>
    </div>
  );
}
export default Dashbord;
