import "./pokemon.css";
import Search from "../search/search";
import Pokemonlist from "../pokemonlist/pokemonlist";
import { useState } from "react";
import Pokedetails from "../pokedetails/pokedetails";
function Pokemon(){
    let [search,setSearch]=useState('');
    return(
        <> 
        <h1 className="pokemon">pokemon</h1>
     <Search updatavalue={setSearch}/>
     {!search? <Pokemonlist/> : <Pokedetails key={search} pokename={search}/>}
    
        </>
    );
}
 export default Pokemon;