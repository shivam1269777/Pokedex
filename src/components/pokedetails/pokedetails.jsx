import axios from "axios";
import { useEffect,useState} from "react";
import {useParams} from "react-router-dom";
import "./pokedetail.css";
import { Link } from "react-router-dom";
function Pokedetails({pokename}){
   let {id}=useParams();
   let[pokemon,setPokemon]=useState({});
async function pokedowload(){
 try{let response; 
    if(pokename)
   {response=await axios.get(`https://pokeapi.co/api/v2/pokemon/${pokename}`);} 
    else{response=await axios.get(`https://pokeapi.co/api/v2/pokemon/${id}`);}
    console.log(response.data);
    setPokemon({
        name: response.data.name,
        weight: response.data.weight,
        image: (response.data.sprites.other.dream_world.front_default!==null)?response.data.sprites.other.dream_world.front_default:response.data.sprites.other.home.front_default,
types: response.data.types.map ((t)=> t.type.name),
    }
);}   
   catch(error)
   {console.log("Something went wrong");}  
    
}
useEffect(()=>{pokedowload()},[]);
    return(
    <div className="pokedetail">
       
<div id="name">Name: {pokemon.name}</div>
<img src={pokemon.image} className="image"/>
<div>Weight: {pokemon.weight}</div>
<div className="type"> Type: {pokemon.types && pokemon.types.map ((t)=> <div key={t}> {t}</div>)}
</div>
{pokename?"" : <Link to="/" id="home">Back</Link>}
    </div>
    )
}

export default Pokedetails;