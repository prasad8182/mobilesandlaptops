import React from 'react'
import { Link } from 'react-router-dom'
const Home = () => {
    return (
        <section>
            <div id="carouselExample" class="carousel slide">
                <div class="carousel-inner">
                    <div class="carousel-item active">
                        <div className="banner1">
                            <h2>Mega Monsoon Sale – Up to 30% OFF!</h2>
                            <p>Grab your favorite smartphones at unbeatable prices. Limited-time offers on top brands.</p>
                            <Link to={'/mobiles'}>
                                <button>👉 Shop Now</button>
                            </Link>
                        </div>
                    </div>
                    <div class="carousel-item">
                        <div className="banner2">
                            <h2>Your Trusted Mobile Brands, All in One Place</h2>
                            <p>Explore the latest from Apple, Samsung, Redmi, Realme & more – with warranty & genuine quality.</p>
                            <Link to={'/mobiles'}>
                                <button>👉 Browse Brands</button>
                            </Link>

                        </div>
                    </div>
                    <div class="carousel-item">
                        <div className="banner3">
                            <h2>New Arrivals – Be the First to Own It!</h2>
                            <p>Discover the latest smartphones with 5G, powerful cameras, and stunning displays.</p>
                            <Link to={'/mobiles'}>
                                <button>👉 View Latest</button>
                            </Link>

                        </div>
                    </div>
                </div>
                <button class="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
                    <span class="carousel-control-prev-icon" aria-hidden="true"></span>
                    <span class="visually-hidden">Previous</span>
                </button>
                <button class="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
                    <span class="carousel-control-next-icon" aria-hidden="true"></span>
                    <span class="visually-hidden">Next</span>
                </button>
            </div>
        </section>
    )
}

export default Home