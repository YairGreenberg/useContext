import { useContext } from "react"
import { ThemeContext } from "../context/ContextProvideer";

function Content() {
    const { color } = useContext(ThemeContext)
    console.log(color);
    let bgc = color === "black" ? "white" : "black"

    return (
        <>
            <div style={{ border: `1px solid ${bgc}`, width: "40px", height: "40px" }}></div>
            <div style={{ border: `1px solid ${bgc}`, width: "40px", height: "40px" }}></div>
            <div style={{ border: `1px solid ${bgc}`, width: "40px", height: "40px" }}></div>
        </>
    )
}

export default Content