    import React, {Component} from "react"


    class FetchingDataFromAPI extends Component {
        constructor() {
            super()
            this.state = {
                loading: false,
                character : {}
            }
        }

        componentDidMount() {
            this.setState({loading: true})
            fetch("https://swapi.co/api/people/1")
            .then(response => response.json())
            .then(data => {
                this.setState({
                    loading : false,
                    character: data // Takes the data out and assign it to a state so it can be referenced and shown
                })
            })
        }

        render () {
            let name = this.state.loading ?  "Loading" : this.state.character.name 
            let height = this.state.loading ?  "Loading" : this.state.character.height 
            return (
                <div>
                    <h1>Name: {name}</h1>
                    <h1>Height: {height}</h1>
                   
                </div>
            )
        }
    }

    export default FetchingDataFromAPI