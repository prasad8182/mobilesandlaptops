import React, { Component } from "react";
import Mobile from "./Mobile";
export default class Mobiles extends Component {
    data= [
        {
            name : 'iphone 16 pro max',
            price:'1,49,000',
            path:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_I76Agx_ReOGE0moaVE-KIuJJiYWIn2Zcwg&s'
        },
        {
            name : 'iphone 16 pro max',
            price:'1,49,000',
            path:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_I76Agx_ReOGE0moaVE-KIuJJiYWIn2Zcwg&s'
        },
        {
            name : 'iphone 16 pro max',
            price:'1,49,000',
            path:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_I76Agx_ReOGE0moaVE-KIuJJiYWIn2Zcwg&s'
        }
    ]


    render() {
         return(
            <div className="mobiles">
                <h1>Mobiles</h1>
                {
                    this.data.map((item, index) => {
                        return(
                            <Mobile name={item.name} price={item.price} path={item.path} />
                        )
                    })
                }
            </div>
         )
    }
}