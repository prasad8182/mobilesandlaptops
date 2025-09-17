import React from "react";

const MovieExample = (movie) =>{
    return (
        <div className="movie">
            <figure>
                <img src={movie.path}/>
               <figcaption>
                    <h2>{movie.title}</h2>
                    <p>{movie.cat}</p>
               </figcaption>
            </figure>
        </div>
    )
}

export default MovieExample