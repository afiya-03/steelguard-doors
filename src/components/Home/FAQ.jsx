import {useState} from "react";

import "./FAQ.css";


import faq from "../../data/faq";



function FAQ(){



const [open,setOpen]=useState(null);


const [search,setSearch]=useState("");





const filteredFAQ = faq.filter((item)=>

item.question
.toLowerCase()
.includes(search.toLowerCase())

);




return(


<section className="faq-section">



<div className="faq-title">


<span>
FAQ
</span>


<h2>

Frequently Asked Questions

</h2>


<p>

Find answers about SteelGuard Doors.

</p>


</div>





<div className="faq-search">


<input

type="text"

placeholder="Search FAQ..."

value={search}

onChange={(e)=>setSearch(e.target.value)}

/>


</div>







<div className="faq-container">



{


filteredFAQ.map((item)=>(


<div

className="faq-item"

key={item.id}

>



<div

className="faq-question"

onClick={()=>


setOpen(

open===item.id

?

null

:

item.id


)


}


>


<h3>

{item.question}

</h3>



<span>

{

open===item.id

?

"−"

:

"+"

}


</span>



</div>







{

open===item.id &&

(

<div className="faq-answer">


<p>

{item.answer}

</p>


</div>


)

}





</div>



))


}





</div>





</section>


)


}



export default FAQ;