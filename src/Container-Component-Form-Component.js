import React from "react"

function FormComponent(props) { // UI Component (Separation of concerns)
    return (
        <main>
            <form>
                <input
                    type="text"
                    value={props.Name}
                    name="firstName"
                    placeholder="First Name"
                    onChange={props.handleChange}
                />
                <br/>
                <input
                    type="text" 
                    value={props.lastName}
                    name="lastName"
                    placeholder="Last Name"
                    onChange={props.handleChange}                    
                />
                <br/>props             <input 
                    type="text"
                    value={props.age}
                    name="age"
                    placeholder="Age"
                    onChange={props.handleChange}
                />
                <br/>
                <label>
                <input
                    type = "radio"
                    name = "gender"
                    value="Male"
                    checked={props.gender ==="Male"}
                    onChange={props.handleChange}
                /> Male
                </label>
                <br/>
                <label>
                <input
                    type = "radio"
                    name = "gender"
                    value="Female"
                    checked={props.gender === "Female"}
                    onChange={props.handleChange}
                /> Female
                </label>
                <br/>
                <label>
                    <select 
                    value={props.destination}
                    name= "destination"
                    onChange={props.handleChange}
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
                    checked={props.dietaryRestrictions.vegetarian}
                    onChange={props.handleChange}
                /> Vegetarian Food
                </label>
                <br/>
                <label>
                <input
                    type = "checkbox"
                    name = "lactoseInt"
                    checked={props.dietaryRestrictions.lactoseInt}
                    onChange={props.handleChange}
                /> Lactose intolerant
                </label>
                 <br/>
                <label>
                <input
                    type = "checkbox"
                    name = "lowSodium"
                    checked={props.dietaryRestrictions.lowSodium}
                    onChange={props.handleChange}
                /> Low sodium
                </label>
                <br/>                    
                <button>Submit</button>
            </form>
            <hr />
            <h2>Entered information:</h2>
            <p>Your name: {props.firstName} {props.lastName}</p>
            <p>Your age: {props.age}</p>
            <p>Your gender: {props.gender}</p>
            <p>Your destination: {props.destination}</p>
            <p>
            Your dietary restrictions:
            <br/>  
            {props.dietaryRestrictions.vegetarian ? <div>Vegetarian meal<br /></div> : ""} 
            {props.dietaryRestrictions.lactoseInt ? <div>Lactose intolerant<br /></div>: ""}
            {props.dietaryRestrictions.lowSodium ? <div>Low Sodium meal</div> : ""}
            </p>
        </main>
    )
}

export default FormComponent