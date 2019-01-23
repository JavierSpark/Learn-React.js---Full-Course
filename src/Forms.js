import React from "react"

class Forms extends React.Component {
    constructor(){
        super()
        this.state = {
            firstName : "",
            lastName : "",
            isFriendly : false,
            gender : "",
            favColor : ""        
        }
        this.handleChange = this.handleChange.bind(this)
    }

    handleChange(event) {
        const {name, value,type,checked} = event.target
        type === "checkbox" ? this.setState({[name] : checked}) : this.setState({[name] : value})
    }

    render() {
        return (
            <form> {/* <form onSubmit = {this.handleSubmit}> */}
                <input 
                    type="text" 
                    value= {this.state.firstName} 
                    name="firstName" 
                    placeholder="First Name" 
                    onChange={this.handleChange} 
                />
                <br/>
                <input 
                    type="text" 
                    value= {this.state.lastName}  
                    name="lastName" 
                    placeholder="Last Name" 
                    onChange={this.handleChange} 
                />
                {
                    /**
                    Other form elements:
                    <textarea /> element
                    <input type = "checkbox" />
                    <input type = "radio" />
                    <select> and <option> elements                                          
                    **/

                    /*
                    Formik libray to deal with forms

                    */
                }
                <br/>
                <textarea 
                    value = {"Default value"}
                    onChange={this.handleChange}
                />
                <br/>
                <label>
                    <input
                        type = "checkbox"
                        name = "isFriendly"
                        checked={this.state.isFriendly}
                        onChange={this.handleChange}
                    /> Is friendly?
                </label>
                <br/>
                <label>
                    <input
                        type = "radio"
                        name = "gender"
                        value="male"
                        checked={this.state.gender ==="male"}
                        onChange={this.handleChange}
                    /> Male
                </label>
                <br/>
                <label>
                    <input
                        type = "radio"
                        name = "gender"
                        value="female"
                        checked={this.state.gender === "female"}
                        onChange={this.handleChange}
                    /> Female
                </label>
                <br/>
                <label>
                <select 
                    value={this.state.favColor}
                    name= "favColor"
                    onChange={this.handleChange}
                >
                    <option value="purple">Purple</option>
                    <option value="red">Red</option>
                    <option value="gold">Gold</option>
                </select> Favorite color
                </label>
                <h1>{this.state.firstName} {this.state.lastName }</h1>
                {this.state.gender? <h2> You are a {this.state.isFriendly? " friendly " : ""} {this.state.favColor} {this.state.gender}</h2> :"" }
                <button>Submit</button> {/* <input type="sumbit" value/> */}
            </form>
        )
    }
}

export default Forms