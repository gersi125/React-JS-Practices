import Header from "./Header"
import EntryData from "../assets/data"
import DestinationEntry from "./DestinationEntry"

function App() {
    const entries = EntryData.map((entry) => {
        return(<DestinationEntry key = {entry.id}{...entry} />)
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
