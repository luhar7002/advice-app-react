import { useEffect, useState } from "react"
import "./AdviceApp.css"

const AdviceApp = () => {
    const [advice , setAdvice] = useState("Please Click Me To Get The Advice");
    const [count , setCount] = useState(0) ;

    async function getAdvice(){
        const res = await fetch("https://api.adviceslip.com/advice") ;
        const data = await res.json() ;
        setAdvice(data.slip.advice) ;
        setCount((c) => c + 1) ;
    }

    useEffect(function () {
        getAdvice() ;
    } , []) ;

  return (
    <div>
        <h3>{advice}</h3>
        <button onClick={getAdvice}>Get Advice</button>
        <p>You Have Got <b>{count}</b> Advices</p>
    </div>
  )
}

export default AdviceApp