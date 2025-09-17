import React from 'react'

const Show = (show) => {
  return (
    <div className='show'>
        <figure>
            <img src={show.path} />
            <figcaption>
                <h2>{show.name}</h2>
                <p>{show.role}</p>
            </figcaption>
        </figure>

    </div>
  )
}

export default Show