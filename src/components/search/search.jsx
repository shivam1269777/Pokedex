import useDebounce from '../../hooks/useDebounce';
import './search.css';

function Search({updatavalue}) {
    const debouncedCallback = useDebounce((e) => updatavalue(e.target.value))
    return (
        <div className="search-wrapper">
            <input 
                id="pokemon-name-search"
                type="text"
                placeholder="pokemon name...."
                onChange={debouncedCallback}
            />

        </div>
    );
}

export default Search;