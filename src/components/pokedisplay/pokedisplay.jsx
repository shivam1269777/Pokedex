import {Link} from "react-router-dom";
import "./pokedisplay.css"
function Pokedisplay({name,image,id}){
    return(
<div  className="pokedisplay">
    < Link to={`/pokedisplay/${id}`} >
    <div className="display"> <span className="name">{name}</span>
<img id ="image" src={image}/></div>
</Link>
</div>
    )
}

export default Pokedisplay;