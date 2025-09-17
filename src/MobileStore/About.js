import React from 'react'

const About = () => {
    return (
        <>
            <section class="container my-5 py-5">
                <div class="row align-items-center p-5">
                    <div class="col-md-6 mb-4 mb-md-0 px-5">
                        <img src="https://static.vecteezy.com/system/resources/previews/008/508/163/non_2x/3d-rendering-shopping-online-on-smartphone-isolated-useful-for-ecommerce-or-business-online-design-png.png" class="img-fluid rounded" alt="About NS MobileStore" />
                    </div>
                    <div class="col-md-6">
                        <h2 class="mb-3">About <span className='text-danger'>NS MobileStore</span></h2>
                        <p>
                            Welcome to <strong>NS MobileStore</strong> – your trusted mobile destination! We bring you the latest smartphones and accessories from top brands like <strong>Apple, Samsung, Realme, OnePlus, Xiaomi</strong> and more.
                        </p>
                        <p>
                            Our mission is to offer 100% genuine products, competitive prices, and excellent customer service. Whether you're a student, a working professional, or a tech enthusiast – we've got something for everyone.
                        </p>
                        <ul class="list-unstyled">
                            <li>✅  Wide range of mobiles & accessories</li>
                            <li>✅  Secure payments & fast delivery</li>
                            <li>✅  Affordable EMI & offers</li>
                            <li>✅  Warranty support & easy returns</li>
                        </ul>
                        <p class="mt-3">
                            <strong>Experience smart shopping – only at NS MobileStore.</strong>
                        </p>
                    </div>
                </div>
            </section>
            <section class="container my-5 py-5 text-center bg-white">
                <h2 class="mb-4">
                    Why Choose <span class="text-primary">NS MobileStore?</span>
                </h2>
                <div class="row g-4">
                    <div class="col-md-3">
                        <div class="p-4 border rounded shadow-sm h-100">
                            <img src="assets/icons/original.png" alt="Genuine Products" width="50" />
                            <h5 class="mt-3">100% Genuine</h5>
                            <p>We deal only in brand-authorized smartphones and accessories.</p>
                        </div>
                    </div>
                    <div class="col-md-3">
                        <div class="p-4 border rounded shadow-sm h-100">
                            <img src="assets/icons/shipping.png" alt="Fast Delivery" width="50" />
                            <h5 class="mt-3">Fast Delivery</h5>
                            <p>Quick and safe doorstep delivery across India.</p>
                        </div>
                    </div>
                    <div class="col-md-3">
                        <div class="p-4 border rounded shadow-sm h-100">
                            <img src="assets/icons/emi.png" alt="Easy EMI" width="50" />
                            <h5 class="mt-3">Easy EMI</h5>
                            <p>Flexible payment options to fit every budget.</p>
                        </div>
                    </div>
                    <div class="col-md-3">
                        <div class="p-4 border rounded shadow-sm h-100">
                            <img src="assets/icons/support.png" alt="Customer Support" width="50" />
                            <h5 class="mt-3">Support</h5>
                            <p>Dedicated support for pre- and post-purchase queries.</p>
                        </div>
                    </div>
                </div>
            </section>
            <section class="container my-5 py-5 bg-light rounded">
                <h2 class="text-center mb-5">What Our Customers Say</h2>
                <div class="row g-4">
                    <div class="col-md-4">
                        <div class="p-4 bg-white rounded shadow-sm h-100">
                            <p>“Amazing experience! Ordered a OnePlus and it arrived in 2 days. The packaging and support were top-notch.”</p>
                            <h6 class="mt-3 mb-0">– Akash R., Hyderabad</h6>
                        </div>
                    </div>
                    <div class="col-md-4">
                        <div class="p-4 bg-white rounded shadow-sm h-100">
                            <p>“NS MobileStore has genuine products at better prices than local shops. I’ll definitely order again.”</p>
                            <h6 class="mt-3 mb-0">– Priya M., Bangalore</h6>
                        </div>
                    </div>
                    <div class="col-md-4">
                        <div class="p-4 bg-white rounded shadow-sm h-100">
                            <p>“I love how easy the site is to use, and the EMI option helped me get my dream phone. Highly recommended!”</p>
                            <h6 class="mt-3 mb-0">– Nikhil S., Pune</h6>
                        </div>
                    </div>
                </div>
            </section>



        </>
    )
}

export default About