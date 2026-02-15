import { useContext } from "react"
import { ThemeContext } from "../context/ContextProvideer";

function Header() {
    const { changeColor ,color } = useContext(ThemeContext)
    return (
        <div>
            <p>title is:{color}</p>
            <button onClick={changeColor}>change color</button>
        </div>
    )
}

export default Header