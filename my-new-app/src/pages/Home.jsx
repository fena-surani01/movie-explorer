import {useState, useRef, useEffect} from "react";
import MovieList from '../components/MovieList'
import { FaSpinner } from "react-icons/fa";

function Home(){
    const [movies,SetMovies] = useState([])
    const [loading,setLoading] = useState(false)

    const searchRef = useRef()

    const fetchMovies = async(query)=>{
        setLoading(true)
        const res = await fetch(`https://www.omdbapi.com/?apikey=d773eb98&s=${query}`)
        const data = await res.json();
        console.log(data)
        SetMovies(data.Search || [])
        setLoading(false)
    }
    useEffect(()=>{
        fetchMovies("Spider-man")
    },[])

    function handleSearch(e){
        e.preventDefault()
        // const searchValue = e.target[0].value;
        // // alert(searchValue)
        // fetchMovies(searchValue)

        const query = searchRef.current.value.trim();
        if(query)
        {
            fetchMovies(query)
        }
    }

    return( 

        <div className="home">
            <form className="search-box" onSubmit={handleSearch}>
                <input 
                    ref={searchRef}
                    type="text" 
                    placeholder="Search for a movie..."
                />
                <button>
                    Search 🔍
                </button>
            </form>

           {
                loading 
                ? 
                <div 
                    style={{
                        display:"flex",
                        justifyContent:"center",
                        alignItems:"center",
                        height:"200px"
                    }}
                >
                    <style>
                    {
                        `
                        @keyframes spin {
                            from {
                                transform: rotate(0deg);
                            }
                            to {
                                transform: rotate(360deg);
                            }   
                        }
                        `
                    }
                    </style>

                    <FaSpinner 
                        style={{
                            fontSize:"40px",
                            animation:"spin 1s linear infinite"
                        }}
                    />
                </div>
                :
                <MovieList movies={movies} />
            }
        </div>

    )

}
export default Home;
