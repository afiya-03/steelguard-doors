import { useState } from "react";

import company from "../../data/company";

import "./Header.css";


function Header(){


const [menuOpen,setMenuOpen] = useState(false);



return(


<header className="header">



<div className="header-container">



{/* LOGO */}

<div className="logo">

{company.name}

</div>






{/* MENU BUTTON */}

<button

className="menu-btn"

onClick={()=>setMenuOpen(!menuOpen)}

aria-label="Toggle Menu"

>


<span></span>

<span></span>

<span></span>


</button>







{/* NAVIGATION */}

<nav

className={menuOpen ? "nav active" : "nav"}

>


<a href="/">
Home
</a>


<a href="/about">
About
</a>


<a href="/products">
Products
</a>


<a href="/gallery">
Gallery
</a>


<a href="/projects">
Projects
</a>


<a href="/contact">
Contact
</a>



</nav>








{/* CONTACT */}


<div className="contact">


<a href={`tel:${company.phone}`}>

📞 {company.phone}

</a>



<a href={`mailto:${company.email}`}>

✉ {company.email}

</a>



</div>





</div>



</header>


)


}


export default Header;