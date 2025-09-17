import React, { Component } from "react";

export default class Mobile extends Component{
    render() {
        return(
            <div className="mobile">
                <figure>
                    <img src={this.props.path} />
                    <figcaption>
                        <h5>{this.props.name}</h5>
                        <p>{this.props.price}</p>
                    </figcaption>
                </figure>

            </div>
        )
    }
}