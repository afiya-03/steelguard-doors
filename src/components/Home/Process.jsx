import "./Process.css";


import {

FaDraftingCompass,
FaCut,
FaPaintRoller,
FaCheckCircle,
FaTruck,
FaTools

} from "react-icons/fa";




function Process(){



const steps=[


{

icon:<FaDraftingCompass/>,

title:"Design",

text:"Creating modern steel door designs according to customer requirements."

},



{

icon:<FaCut/>,

title:"Laser Cutting",

text:"Precision cutting technology for perfect door structure."

},



{

icon:<FaPaintRoller/>,

title:"Powder Coating",

text:"Premium finishing for durability and long life."

},



{

icon:<FaCheckCircle/>,

title:"Quality Testing",

text:"Every door passes strict quality and safety checks."

},



{

icon:<FaTruck/>,

title:"Delivery",

text:"Safe and secure delivery to your location."

},



{

icon:<FaTools/>,

title:"Installation",

text:"Professional installation by experienced team."

}



];





return(



<section className="process-section">



<div className="process-title">


<span>
Our Process
</span>


<h2>

From Design To Installation

</h2>


<p>

Advanced manufacturing process for premium steel doors.

</p>


</div>





<div className="process-grid">



{

steps.map((step,index)=>(


<div

className="process-card"

key={index}

>


<div className="process-icon">

{step.icon}

</div>



<div className="number">

0{index+1}

</div>



<h3>

{step.title}

</h3>



<p>

{step.text}

</p>



</div>



))


}



</div>




</section>


)


}



export default Process;