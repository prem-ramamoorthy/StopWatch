import { useState, useEffect, useRef } from "react";

function StopWatch() {

    const [isRunning , setRunning ] = useState(false) ;
    const [elapsedTime , setElapsedTime ] = useState(0) ;
    const intervalID = useRef(null) ;
    const StartTime = useRef(0) ;

    useEffect(()=>{
        if(isRunning) {
            intervalID.current = setInterval(()=>{
                setElapsedTime(Date.now() - StartTime.current ) ;
            } , 10) ;
        }
        return () => {
            clearInterval(intervalID.current)  ;
        }
    } , [isRunning]) ;

    function start(){
        setRunning(true) ;
        StartTime.current = Date.now() - elapsedTime ;
    }

    function stop(){
        setRunning(false) ;
    }

    function reset(){
        setRunning(false) ;
        setElapsedTime(0) ;
    }

    const formatter = ()=> {
        let hour = Math.floor(elapsedTime / (1000 * 60 * 60)) ;
        let minutes = Math.floor(elapsedTime / (1000 * 60 ) % 60) ;
        let seconds = Math.floor(elapsedTime / (1000 ) % 60) ;
        let milliseconds = Math.floor((elapsedTime % 1000) / 10 ) ;

        hour = String(hour).padStart(2,"0") ;
        minutes = String(minutes).padStart(2,"0") ;
        seconds = String(seconds).padStart(2,"0") ;
        milliseconds = String(milliseconds).padStart(2,"0") ;

        return `${minutes}:${seconds}:${milliseconds}` ;
    }

    return (
        <div className="container">
            <h1>{formatter()}</h1>
            <div className="buttons">
                <button onClick={start}>Start</button>
                <button onClick={stop}>Stop</button>
                <button onClick={reset}>Reset</button>
            </div>
        </div>
    );
}

export default StopWatch ;