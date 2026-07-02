import "./WhyChooseUs.css";


import {

FaShieldAlt,
FaAward,
FaMicrochip,
FaTools,
FaHeadset,
FaGem,
FaLock

} from "react-icons/fa";





function WhyChooseUs(){



const items=[


{

icon:<FaAward/>,

title:"Warranty",

text:"Long lasting doors with reliable warranty protection."

},



{

icon:<FaShieldAlt/>,

title:"Quality",

text:"Premium quality materials with strict testing."

},



{

icon:<FaMicrochip/>,

title:"Technology",

text:"Advanced manufacturing technology."

},




{

icon:<FaTools/>,

title:"Installation",

text:"Professional installation by experts."

},




{

icon:<FaHeadset/>,

title:"Support",

text:"Dedicated customer support anytime."

},




{

icon:<FaGem/>,

title:"Premium Materials",

text:"Strong steel with luxury finishing."

},




{

icon:<FaLock/>,

title:"Safety",

text:"Maximum security for your family."

}


];






return(



<section className="why-section">



<div className="why-title">


<span>
Why Choose Us
</span>


<h2>

Built For Strength.
Designed For Luxury.

</h2>


<p>

SteelGuard Doors delivers premium security doors
with unmatched quality.

</p>


</div>





<div className="why-grid">



{

items.map((item,index)=>(



<div

className="why-card"

key={index}

>


<div className="why-icon">

{item.icon}

</div>




<h3>

{item.title}

</h3>




<p>

{item.text}

</p>



</div>



))


}



</div>




</section>


)


}



export default WhyChooseUs;