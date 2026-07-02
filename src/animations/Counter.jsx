import {useEffect,useState} from "react";



function Counter({number,text}){


const [count,setCount]=useState(0);



useEffect(()=>{


let start=0;


const timer=setInterval(()=>{


start++;


setCount(start);



if(start>=number){

clearInterval(timer);

}


},20);



},[number]);




return(


<div>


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