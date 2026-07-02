import company from "../../data/company";


function WhatsApp(){

return(

<a

href={`https://wa.me/${company.phone.replace(/\D/g,"")}`}

target="_blank"

rel="noopener noreferrer"

className="whatsapp"

>

💬 WhatsApp

</a>

)

}


export default WhatsApp;