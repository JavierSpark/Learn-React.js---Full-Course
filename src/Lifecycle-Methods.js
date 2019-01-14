import React from "react"

class LifecycleMethodsP1 extends React.Component {
    constructor() {
        super(
            this.state = {}
        )
    }

    componentDidMount() { // Only called once, component doesn't unmount and mount
    // after the component finish mounting    
    // GET the data (API) And need to correctly display the data
    }

    componentWillReceiveProps(nextProps) { // Soon to get depreciated 
        if(nextProps.myProperty !== this.props.myProperty) {
            // Do something here
        }
    }

    shouldComponentUpdate() { // Decision if a component needs to rerender 
        // Limits and control when a component actually requieres to update
        // Optimize the app reducing the number of unnecessary updates
    }

    componentWillUnmount( {
        // Once it's job is done and it's no longer needed
        // Clean up code before a component dissapear
    })

    static getDerivedStateFromProps(props, state) {
        // Return the new,nupdated state based upon the props
        // Rare caces when a component takes props from a parent and sets
        // it's own state based on those props
    }

    getSnapshotBeforeUpdate() { 
        // Creates a backup data of the current state of thing as an snapshot
    }

    render () { // Render is a Lifecycle method, can be called many times usually each time something changes
        return (
            <div>
                Some stuff
            </div>
        )
    }
}

export default LifecycleMethodsP1