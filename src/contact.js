import "./contact.css";

function contactLoad(){
  const content= document.getElementById("content");
  const contactDiv = document.createElement("div")

  const heading = document.createElement("h1");
   heading.textContent = "CONTACT US!!!";
  const phoneNumber= document.createElement("p");
  phoneNumber.textContent= "You can reach us on +2122 83902(calls only)";
   const email= document.createElement("p");
   email.textContent= "Send us a message on G-mail: bigplay@gmail.com";

   contactDiv.appendChild(heading);
  contactDiv.appendChild(phoneNumber);
  contactDiv.appendChild(email);
  content.appendChild(contactDiv);
}
export default contactLoad;