/*
Challenge:

Given a stateless functional component:
1. Follow the steps necessary to add state to it,
2. Have state keep track of whether the user is logged in or not
3. Add a button that logs the user in/out
    a. extra challenge - make the button display "log in" if they're not logged in and "log out" if they are
4. Display text that says "Logged in" if the user is logged in, or "Logged out" if they're not.
*/

import React, {Component} from "react"

class ConditionalRenderingPractice extends Component {
    constructor() {
        super()
        this.state = {
            isLoggedIn : true
        }
        this.log = this.log.bind(this)
    }

    log() {
        this.setState(loginState => {
            return {
                isLoggedIn : !loginState.isLoggedIn //  loginState.isLoggedIn =! loginState.isLoggedIn
            }
        })        
    }

    render() {
        let buttonText = this.state.isLoggedIn ? "Log out" : "Log in"
        let loginText = this.state.isLoggedIn ? "Logged in" : "Logged out"
        return (
            <div>
                <h2>{loginText}</h2>
                <button onClick={() => this.log()}>{buttonText}</button>
            </div>
        )
    }
}

export default ConditionalRenderingPractice
