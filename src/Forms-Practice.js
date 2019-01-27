import React, {Component} from "react"

/**
 * Challenge: Wire up the partially-finished travel form so that it works!
 * Remember to use the concept of controlled forms
 * https://reactjs.org/docs/forms.html
 * 
 * All information should be populating the text below the form in real-time
 * as you're filling it out
 * 
 * This exercise is adapted from the V School curriculum on vanilla JS forms:
 * https://coursework.vschool.io/travel-form/
 * 
 * All of our challenges and learning resources are open for the public
 * to play around with and learn from at https://coursework.vschool.io
 */

class FormsPractice extends Component {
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
            <main>
                <form>
                    <input
                        type="text"
                        value={this.state.firstName}
                        name="firstName"
                        placeholder="First Name"
                        onChange={this.handleChange}
                    />
                    <br/>
                    <input
                        type="text" 
                        value={this.state.lastName}
                        name="lastName"
                        placeholder="Last Name"
                        onChange={this.handleChange}                    
                    />
                    <br/>
                    <input 
                        type="text"
                        value={this.state.age}
                        name="age"
                        placeholder="Age"
                        onChange={this.handleChange}
                    />
                    <br/>
                    <label>
                    <input
                        type = "radio"
                        name = "gender"
                        value="Male"
                        checked={this.state.gender ==="Male"}
                        onChange={this.handleChange}
                    /> Male
                    </label>
                    <br/>
                    <label>
                    <input
                        type = "radio"
                        name = "gender"
                        value="Female"
                        checked={this.state.gender === "Female"}
                        onChange={this.handleChange}
                    /> Female
                    </label>
                    <br/>
                    <label>
                        <select 
                        value={this.state.destination}
                        name= "destination"
                        onChange={this.handleChange}
                        >
                        <option value="">Choose your destination</option>
                        <option value="Paris">Paris</option>
                        <option value="Seoul">Seoul</option>
                        <option value="Amsterdam">Amsterdam</option>
                    </select> 
                    </label>
                    <br />
                    <label>
                    <input
                        type = "checkbox"
                        name = "vegetarian"
                        checked={this.state.dietaryRestrictions.vegetarian}
                        onChange={this.handleChange}
                    /> Vegetarian Food
                    </label>
                    <br/>
                    <label>
                    <input
                        type = "checkbox"
                        name = "lactoseInt"
                        checked={this.state.dietaryRestrictions.lactoseInt}
                        onChange={this.handleChange}
                    /> Lactose intolerant
                    </label>
                    <br/>
                    <label>
                    <input
                        type = "checkbox"
                        name = "lowSodium"
                        checked={this.state.dietaryRestrictions.lowSodium}
                        onChange={this.handleChange}
                    /> Low sodium
                    </label>
                    <br/>                    
                    <button>Submit</button>
                </form>
                <hr />
                <h2>Entered information:</h2>
                <p>Your name: {this.state.firstName} {this.state.lastName}</p>
                <p>Your age: {this.state.age}</p>
                <p>Your gender: {this.state.gender}</p>
                <p>Your destination: {this.state.destination}</p>
                <p>
                Your dietary restrictions:
                <br/>  
                {this.state.dietaryRestrictions.vegetarian ? <div>Vegetarian meal<br /></div> : ""} 
                {this.state.dietaryRestrictions.lactoseInt ? <div>Lactose intolerant<br /></div>: ""}
                {this.state.dietaryRestrictions.lowSodium ? <div>Low Sodium meal</div> : ""}
                </p>
            </main>
        )
    }
}

export default FormsPractice
