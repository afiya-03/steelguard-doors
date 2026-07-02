import { useEffect, useState } from "react";


function Counter({number, text}){


const [count,setCount] = useState(0);



useEffect(()=>{


let start = 0;


const timer = setInterval(()=>{


start++;


setCount(start);



if(start === number){

clearInterval(timer);

}


},20);



return ()=>clearInterval(timer);



},[number]);





return(


<div className="stat-card">


<h2>

{count}+

</h2>



<p>

{text}

</p>


</div>


)


}



export default Counter;