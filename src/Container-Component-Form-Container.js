import React, {Component} from "react"
import FormComponent from "../src/Container-Component-Form-Component"

class FormContainer extends Component { // Business logic (Separation of concerns)
    constructor() {
        super()
        this.state = {
            firstName : "",
            lastName : "",
            age : "",
            gender : "",
            destination : "",
            "dietaryRestrictions" : {
                vegetarian : "",
                lactoseInt : "",
                lowSodium : ""
            }
         
        }
        this.handleChange = this.handleChange.bind(this)
    }

    handleChange(event) {
        const {name, value, type, checked} = event.target
        type === "checkbox" ? 
        this.setState(prevState => {
            return {
                dietaryRestrictions : {
                    ...prevState.dietaryRestrictions,
                    [name] : checked}
                }
            })           
        : 
        this.setState({[name] : value}) 
    }
    
    render() {
        return (
            <FormComponent
            handleChange={this.handleChange}
            {...this.state}
            // data={this.state}
            />
        )
    }
}

export default FormContainer
