
import React, { useState } from 'react'
import Display from './Display'
import ButtonPanel from './ButtonPanel'

const Calculator = () => {

    const [input, setInput] = useState("");

    const handleButtonClick = (value) => {
        setInput((prev) => prev + value);
    };

    const handleClear = () =>{
        setInput("");
    };
    const handleCalculate = () => {
        try {
            setInput(eval(input).toString());   
        } catch {
            setInput("Error");
        }
    };

  return (
   <>
   <div className='card shodow p-4'
   style={{ width : "320px"}}>

   <Display value={input} />
<ButtonPanel 
onButtonClick={handleButtonClick}
onClear={handleClear}
onCalculate={handleCalculate}
/>
   </div>
   </>
  )
}
export default Calculator