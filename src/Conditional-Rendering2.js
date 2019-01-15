import React, {Component} from "react"
import MessagesCount from "../src/MessagesCount"

class ConditionalRendering2 extends Component {
    constructor() {
        super()
        this.state = {
            unreadMessages : [
                "Call your dad!",
                "New spam email available",
                "Kappa"
            ]
        }
    }

    render() {
        return(
            <MessagesCount unreadMessages= {this.state.unreadMessages} />
        )
    }
}

export default ConditionalRendering2