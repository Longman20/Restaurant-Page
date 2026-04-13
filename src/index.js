import "./global.css"
import contactLoad from "./contact.js";
import homeLoad from "./home.js";
import menuLoad from "./menu.js";


function clearContent () {
const content = document.getElementById('content');
 content.textContent = '';
}

function initializeWebsite () {
   homeLoad();

   const homeButton = document.getElementById('home-btn');
   const menuButton = document.getElementById('menu-btn');
   const contactButton = document.getElementById('contact-btn');

   homeButton.addEventListener('click',() =>{
      clearContent();
      homeLoad();
   });

    menuButton.addEventListener('click',() =>{
      clearContent();
      menuLoad();
   });
    
   
    contactButton.addEventListener('click',() =>{
      clearContent();
      contactLoad();
   });
    
};
initializeWebsite();
