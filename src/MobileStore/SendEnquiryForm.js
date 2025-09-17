import React, { Component } from 'react'

export class SendEnquiryForm extends Component {
    constructor() {
        super();

        this.state = {
            name: "",
            mobile: "",
            email: ""
        }
    }
    changeData = (e) => {
        console.log(e.target.name ,e.target.value);
        this.setState({
            [e.target.name]: e.target.value
        })
    }

    submitHandler = (e) => {
        e.preventDefault()
        const nameError = document.getElementById('nameError')
        const mobileError = document.getElementById('mobileError')
        const emailError = document.getElementById('emailError')

        const nameExp= /^[a-zA-Z\s]+$/
        const numExp =/^[0-9]+$/
        const emailExp = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/


        console.log(this.state);
        
        const {name , mobile , email} = this.state

        // Name Validation
        if(name === ''){
            nameError.textContent= `Name is Mandatory`
        }
        else{
            if(name.match(nameExp)){
                nameError.textContent=``
            }
            else{
                nameError.textContent=`Name Should contain numbers Only`
            }
        }


        // mobile validation
        if(mobile === ''){
            mobileError.textContent=`Mobile number should be mandatory`
        }
        else{
            if(mobile.match(numExp)){
                if(mobile.length === 10){
                    mobileError.textContent=``
                }
                else{
                    mobileError.textContent =`Mobile number should be in 10 digits`
                }

            }
            else{
                mobileError.textContent=`mobile number is invalid or should contain numbers only`
            }
        }

        // email bvalidation
        if(email === ''){
            emailError.textContent=`Email should be mandatory`
        }
        else{
            if(email.match(emailExp)){
                emailError.textContent=``
            }
            else{
                emailError.textContent=`email should be in format`
            }
        }
    }


    render() {
        return (
            <form className="p-4 border rounded shadow-sm bg-white" onSubmit={this.submitHandler}>
                <input type='text' name='name' value={this.state.name} onChange={this.changeData} className='form-control mb-3' placeholder='Enter your Name' />
                <p id='nameError'></p>
                <input type='text' name='mobile'  onChange={this.changeData} className='form-control mb-3' placeholder='Enter Mobile Number' />
                <p id='mobileError'></p>
                <input type='text' name='email'  onChange={this.changeData} className='form-control mb-3' placeholder='Enter Email Address' />
                <p id='emailError'></p>
                <input type='submit' className='form-control mb-3' />
            </form>
        )
    }
}

export default SendEnquiryForm