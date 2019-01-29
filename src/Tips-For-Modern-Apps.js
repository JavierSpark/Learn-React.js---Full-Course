/**
 * Modern/advanced React features/topics to learn:
 * 
 * Official React Context API - https://reactjs.org/docs/context.html
 * Error Boundaries - https://reactjs.org/docs/error-boundaries.html
 * render props - https://reactjs.org/docs/render-props.html
 * Higher Order Components - https://reactjs.org/docs/higher-order-components.html
 * React Router - https://reacttraining.com/react-router/core/guides/philosophy
 * React Hooks - https://reactjs.org/docs/hooks-intro.html
 * React lazy, memo, and Suspense - https://reactjs.org/blog/2018/10/23/react-v-16-6.html
 */

import React, {Component} from "react"

class Tips extends Component {
    state = { textDisplay : ""}   
    /* No need for a constructor or and this.state reference
    constructor() {
        super()
        this.state = {
            textDisplay : ""
        }
        // Binding isn't requiered anymore since handleChange is an arrow function
        // this.handleChange = this.handleChange.bind(this)
    }
    */

    // Change to arrow function giving a lexical "this"
    // Not creating a new enviroment but rather uses the one already existing
handleChange = (event) => {
    const {name, value} = event.target
    this.setState({
        [name] : value
    })
}

render() {
    return (
        <main>
            <form>
                <input 
                type = "text"
                name = "textDisplay"
                value={this.state.textDisplay}
                onChange={this.handleChange}
                placeholder="Write here"
                />
            </form>
            <h1>{this.state.textDisplay}</h1>
        </main>
        )
    }
}

export default Tips