import "bootstrap/dist/css/bootstrap.min.css";
import "../style/login.css"

function Add(){

    


    return (
        <div>
            <h1>Ajouter une tache</h1>
            <form action="submit"className="form-control  pt-5" >

                <input type="text" placeholder="new todo" />
                <button type="submit" className="btn btn-primary mt-1">add</button>
            </form>
        </div>
    )
}
export default Add