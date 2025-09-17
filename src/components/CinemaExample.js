import React from "react";

const CinemaExample = (cinema) => {
    return (
        <div className="cinema">
            <figure>
                <img src ={cinema.path}/>
                <figcaption>
                    <h2>{cinema.title}</h2>
                    <p>{cinema.cat}</p>
                </figcaption>
            </figure>
        </div>
    )
}

export default CinemaExample