import Header from "./Header"
import EntryData from "../assets/data"
import DestinationEntry from "./DestinationEntry"

function App() {
    const entries = EntryData.map((entry) => {
        return(
            <DestinationEntry key = {entry.id}
                        img = {entry.img}
                        title = {entry.title}
                        country = {entry.country}
                        dates = {entry.dates}
                        googleMapsLink = {entry.googleMapsLink}
                        text = {entry.text} />)
        })
    return (
        <>
            <Header />
            <main className="Container">
                {entries}
            </main>
        </>
    )
}

export default App
