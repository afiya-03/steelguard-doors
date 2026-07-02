import "./Contact.css";


import {

FaPhone,
FaEnvelope,
FaWhatsapp,
FaMapMarkerAlt

} from "react-icons/fa";



function Contact(){



return(



<section className="contact-section">



<div className="contact-title">


<span>
Contact Us
</span>


<h2>

Get In Touch With SteelGuard Doors

</h2>


<p>

Contact us for premium steel doors and installation.

</p>


</div>







<div className="contact-container">





<div className="contact-details">



<h3>

Company Details

</h3>




<div className="contact-box">


<FaMapMarkerAlt/>


<p>

Gachibowli, Hyderabad

</p>


</div>





<div className="contact-box">


<FaPhone/>


<p>

+91 90106 00096

</p>


</div>





<div className="contact-box">


<FaEnvelope/>


<p>

rayees.rehaman@gmail.com

</p>


</div>





<a

href="https://wa.me/919010600096"

target="_blank"

className="whatsapp"

>


<FaWhatsapp/>

Chat On WhatsApp


</a>





</div>









<div className="contact-form">



<h3>

Send Message

</h3>



<form>


<input

type="text"

placeholder="Your Name"

/>




<input

type="email"

placeholder="Your Email"

/>




<input

type="tel"

placeholder="Phone Number"

/>





<textarea

placeholder="Your Message"

rows="5"

/>





<button>

Submit

</button>



</form>



</div>






</div>









<div className="map">


<iframe

title="SteelGuard Location"

src="https://www.google.com/maps?q=Gachibowli%20Hyderabad&output=embed"

loading="lazy"

/>


</div>







</section>



)



}



export default Contact;