function Todo({ infotodo, infoclick }) {
  return (
    <div className="container row col-md-4">
      {infotodo.titre} <h5 className="pt-2 mt-2"> {infotodo.date} </h5>{" "}
      <button className="mt-2 justify-self-end" onClick={infoclick(infotodo.id)}>
        {" "}
        complete x
      </button>{" "}
    </div>
  );
}
export default Todo;
