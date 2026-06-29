import { useState,useEffect,useRef } from "react"
import {useParams} from 'react-router-dom'
import { FaSpinner } from "react-icons/fa";

function MovieDetail(){
    const {id} = useParams()
    const [movie,setMovies] = useState(null)
    const [loading,setLoading] = useState(true)
    
    const  getMovie =  async() => {
        setLoading(true)

        const res = await fetch(`https://www.omdbapi.com/?apikey=d773eb98&i=${id}`)
        const data = await res.json();
        setMovies(data)
        setLoading(false)

    }

    useEffect(()=>{
        getMovie();
        
    },[])

    return(
        <>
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
                <div className="movie-detail">
                    <div className="movie-poster">

                        <img 
                            src={movie.Poster}
                            alt={movie.Title}
                        />

                    </div>

                    <div className="movie-content">

                        <h1>{movie.Title}</h1>
                        <div className="movie-meta">
                            <span>⭐{movie.Ratings[0]?.Value}</span>
                            <span>{movie.Year}</span>
                            <span>Action</span>
                        </div>
                        <p>
                            <b>Released:</b> {movie.Released}
                        </p>
                        <p>
                            <b>Director:</b> {movie.Director}
                        </p>
                        <p>
                            <b>Actors:</b> {movie.Actors}
                        </p>
                        <p className="plot">
                        {movie.Plot}
                        </p>

                    </div>           
                </div>
            }
     
        </>

    )
}


export default MovieDetail
