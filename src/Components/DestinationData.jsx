import { Component } from "react";
import Mountain1 from "../assets/mount.jpg"
import Mountain2 from "../assets/mount-2.jpg"
import Mountain3 from "../assets/mount-3.jpg"
import Mountain4 from "../assets/mount-4.jpg"
import "./DestinationStyles.css";
class DestinationData extends Component{
    render(){
        return(
            <div className={this.props.className}>
                        <div className="des-text">
                            <h1>{this.props.heading}</h1>
                            <p>{this.props.text}</p>
            
                        </div>
                        <div className="image">
                            <img alt="img" src={this.props.img1}/>
                            <img alt="img" src={this.props.img2}/>
                        </div>
                    </div>
        )
    }
}

export default DestinationData