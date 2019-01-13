import React from "react"

class ChangingState extends React.Component {
    constructor() {
        super()
        this.state = {
            count : 0
        }
        this.addOneToCount = this.addOneToCount.bind(this)
        this.doubleCount = this.doubleCount.bind(this)
        this.halveCount = this.halveCount.bind(this)
    }

    addOneToCount() {
        this.setState((prevState) => {
            return {
                count : prevState.count + 1          
            } 
        })
    }

    doubleCount() {
        this.setState((prevState) => {
            return {
                count : prevState.count * 2          
            } 
        })
    }

    halveCount() {
        this.setState((prevState) => {
            return {
                count : prevState.count / 2          
            } 
        })
    }

    render() {          
        return (
            <div>
                <h1>{this.state.count}</h1>
                <button onClick={this.addOneToCount} >Add one!</button>
                <button onClick={this.doubleCount} >Double it!</button>
                <button onClick={this.halveCount} >Halve it!</button>
            </div>
        )
    }
}

export default ChangingState