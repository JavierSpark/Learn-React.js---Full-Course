import React from "react"
import Conditional from "../src/Conditional"
import Loading from "../src/Loading"

class ConditionalRendering extends React.Component {
    constructor() {
        super()
        this.state = {
            isLoading : true
        }
    }

    componentDidMount() {
        setTimeout(() => {
            this.setState ({
                isLoading : false                  
            })       
        }, 1500);
    }

    render() {
        return (
            <div>
            {this.state.isLoading ? 
            <Loading/> : <Conditional/>} 
            </div>
        )
    }
}

export default ConditionalRendering