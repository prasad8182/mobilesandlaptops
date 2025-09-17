import React from "react";
import SendEnquiryForm from "./SendEnquiryForm";

const Contact = () => {
    return (
        <section className="container my-5">
            <h2 className="text-center mb-4">Contact <span className="text-primary">NS MobileStore</span></h2>
            <p className="text-center text-muted mb-5">
                Have questions or need support? Reach out to us via the form or our contact details below.
            </p>
            <div className="row g-4">
                <div className="col-lg-6">
                    <SendEnquiryForm />
                </div>
                <div className="col-lg-6">
                    <div className="p-4 border rounded shadow-sm bg-white h-100">
                        <h5>Our Store Address</h5>
                        <p>NS MobileStore, Main Road, Hyderabad, Telangana, India</p>

                        <h5>Call Us</h5>
                        <p><a href="tel:+911234567890" className="text-decoration-none">+91 9390290650</a></p>

                        <h5>Email Us</h5>
                        <p><a href="mailto:support@nsmobilestore.com" className="text-decoration-none">support@nsmobilestore.com</a></p>

                        <h5>Store Timings</h5>
                        <p>Mon - Sat: 10:00 AM - 9:00 PM<br />Sunday: 11:00 AM - 8:00 PM</p>
                    </div>
                </div>
            </div>
            <div className="row">
                <h2 className="text-center pt-4 pb-4">Find Us</h2>
                <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d61069.6871903528!2d80.74915629421696!3d16.9324211020985!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a35d7173dff23f7%3A0x968127387bf19f83!2sMutchinapalle%2C%20Andhra%20Pradesh%20521215!5e0!3m2!1sen!2sin!4v1754387129143!5m2!1sen!2sin" width="600" height="450" style={{ border: 0 }} allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
            </div>
        </section>
    );
};

export default Contact;
