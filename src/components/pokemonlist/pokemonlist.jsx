import "./pokelist.css"
import axios from "axios"
import { useEffect, useState } from "react";
import Pokedisplay from "../pokedisplay/pokedisplay";
function Pokemonlist(){
    let [pokelist,setPokelist]=useState([]);
    let [isloading,setIsloading]=useState(true);
    let[pokeurl,setPokeurl]=useState("https://pokeapi.co/api/v2/pokemon");
    let[next,setNext]=useState(" ");
    let[prev,setPrev]=useState(" ");
        async function downloadpoke(){
            try{setIsloading(false);
                let response=await axios.get(pokeurl);
                let pokemons=(response.data.results);
                setNext(response.data.next);
                setPrev(response.data.previous);
                let pokedata=pokemons.map((poke)=>axios.get(poke.url));
                let pokeorgd= await axios.all(pokedata);
                let resp=pokeorgd.map((pok)=>{
                    let res=pok.data;
                    return{
                        id:res.id,
                       name : res.name,
                       image: (res.sprites.other.dream_world.front_default!==null)?res.sprites.other.dream_world.front_default:res.sprites.other.home.front_default,
                        type :res.types
                    };
                   
                });
               
                setPokelist(resp);}
                catch(error){
                    console.log("something went wrong");
                }
                
            }


   
    useEffect(()=>{
downloadpoke();
    },[pokeurl])
    
    return(
        <div className="pokelist">  
<div className="pokelist_s">
{(isloading)?"Loading": pokelist.map((p)=> <Pokedisplay name={p.name} image={p.image} key={p.id} id={p.id}/>)
    }
   </div>
   <div className="pokebuttons">
        <button disabled={prev==null}
        onClick={()=> setPokeurl(prev)}>Previous</button>
        <button disabled={next==null} onClick={()=> setPokeurl(next)}>NEXT</button>
    </div>
     </div>)}

export default Pokemonlist;
    