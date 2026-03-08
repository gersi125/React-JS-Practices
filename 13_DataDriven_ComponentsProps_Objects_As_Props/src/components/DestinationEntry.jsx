import MarkerIcon from "../assets/marker.png"

function DestinationEntry(props) {
console.log(props)
return (
    <article className="location-entry">
        <div className="location-image-container">
            <img className = "location-image"
                    src={props.img.src} 
                    alt={props.img.alt}/>
            </div>
            <div>
                <img className="location-marker" src = {MarkerIcon} alt="location marker"/>
                <span className="location-country">{props.country}</span>
                <a href= {props.googleMapsLink}>
                    View on Google Maps
                </a>
                <h2>{props.title}</h2>
                <p>{props.dates}</p>
                <p>{props.text}</p>
            </div>
    </article>

    )
}
export default DestinationEntry