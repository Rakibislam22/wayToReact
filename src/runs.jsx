import { useState } from "react"
import './App.css'

export default function RunCounter() {

    const [runs, setRuns] = useState(0);

    const handleRunAdd = () => {
        const newRun = runs + 1;
        setRuns(newRun);
    }

    const handleRunMainus = () => {
        if (runs > 0) {
            const subRun = runs - 1;
            setRuns(subRun);
        }

        else alert("Run already 0");
    }

    const buttonStyle = {
        margin: '5px'
    }

    return (
        <div className='border' >
            <h2 >Task-1</h2>
            <h3>Runs: {runs} </h3>
            <button style={buttonStyle} onClick={handleRunAdd}>Add 1</button>
            <button style={buttonStyle} onClick={handleRunMainus}>Minus 1</button>
            <button style={buttonStyle} onClick={() => { setRuns(0) }}>Reset</button>
        </div>
    )

}