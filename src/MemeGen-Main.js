import React, {Component} from "react"
import "../src/memeGen-Style.css"

class MemeGenMain extends Component {
    constructor() {
        super()
        this.state = {
            topText : "",
            bottomText : "",
            randomImage : "http://i.imgflip.com/1bij.jpg",
            allMemeImages : []
        }
        this.handleChange = this.handleChange.bind(this)
        this.handleSumbit = this.handleSumbit.bind(this)
    }

    handleChange(event) {
        const {name, value} = event.target
        this.setState({[name] : value}) 
    }

    handleSumbit(event) {
        event.preventDefault()
        let randomIndex = Math.floor(Math.random()*this.state.allMemeImages.length) // Gets a random index(number)
        let randomMemeImage = this.state.allMemeImages[randomIndex].url //Use the random index to get the corresponding image url
        this.setState({randomImage : randomMemeImage}) //Updates state of the random image
    }

    componentDidMount() {
        fetch("https://api.imgflip.com/get_memes")
        .then(response => response.json())
        .then(response => {
            const{memes} = response.data  // const{data} = response
            console.log(memes[0]) // console.log(data.memes[0])
            this.setState({
                allMemeImages: memes
            })
        })
    }

    render() {
        return (
            <div>
                <form className = "meme-form" onSubmit={this.handleSumbit}>
                    <input
                        type="text"
                        value={this.state.topText}
                        name="topText"
                        placeholder="Top Text"
                        onChange={this.handleChange}
                    />
                    <br/>
                    <input
                        type="text"
                        value={this.state.bottomText}
                        name="bottomText"
                        placeholder="Bottom Text"
                        onChange={this.handleChange}
                    />
                    <br/>
                <button>Generate</button>
                </form>        
                <div className = "meme">
                    <img src= {this.state.randomImage} alt= "" />
                    <h2 className = "top">{this.state.topText}</h2>
                    <h2 className = "bottom">{this.state.bottomText}</h2>
                </div>
            </div>
        )
    }
}

export default MemeGenMain