import { createContext, useState } from 'react';


const ThemeContext = createContext();

function ContextProvideer({children}) {
    const [color, setColor] = useState('light');
    function changeColor() {
        console.log("hi");
        
        if (color === 'black') {
            setColor('white')
        }
        else {
            setColor('black')
        }
    }
  return (
    <div style={{backgroundColor: `${color}`,color:"green"}}>
      <ThemeContext value={{color,setColor,changeColor}}>
        {children}
      </ThemeContext>

    </div>
  );
}

export  {ContextProvideer, ThemeContext};
