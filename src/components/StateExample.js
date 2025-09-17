import React, { Component } from 'react'

export class StateExample extends Component {

    constructor(){
        super()
        this.state={
            count:0
        }
    }

    add = () => {
        this.setState({
          count: this.state.count + 1  
        })
    }
    sub = () => {
        this.setState({
            count:this.state.count - 1
        })
    }
    reset = () => {
        this.setState({
            count:0
        })
    }

  render() {
    return (
      <div className='container p-5 '>
        <h1>Counter : {this.state.count} </h1>
        <button className='m-2' onClick={this.add}>Add</button>
        <button className='m-2' onClick={this.sub}>Sub</button>
        <button className='m-2' onClick={this.reset}>Reset</button>

      </div>
    )
  }
}

export default StateExample