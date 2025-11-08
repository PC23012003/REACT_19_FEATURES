import { ThemeContext } from "./Theme"
import { use } from "react"

const Card = () => {

    const context = use(ThemeContext);

    if(!context) {
        throw new Error ('card must be within ThemeProvider')
    }

    const { theme, toggleTheme} = context;

  return (
     <div 
        className={`w-[20rem] p-[2rem] ${
        theme === "Light" ? "bg-white" : "bg-teal-900"
        }`}
    >
        <h1
            className={`text-teal-300 ${
                theme === 'Light' ? 'text-black' : 'text-white'
                }`}
        >
            Theme Card
        </h1>
        <p className={`${theme === "Light" ? 'text-black': 'text-white'}`}>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Qui, 
            provident earum quas atque consequatur corrupti.
        </p>

        <button 
            className={"bg-teal-300 p-2 rounded-full text-white mt-2[rem]"}
            onClick={toggleTheme}>
                {theme === 'Light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
        </button>
    </div>
  )
}

export default Card