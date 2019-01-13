import React from "react"

class State extends React.Component {
    constructor () {
        super ()
        this.state = {  // state is an OBJECT
            answer : ", now it IS"
        } 
    }
    render () {
        return (
            <div>
                <h1>This is not a state {this.state.answer}</h1> 
                {/*} <ChildComponent answer ={this.state.answer}/> { Passing a state to a child component */} 
            </div>

        )
    }

}

export default State