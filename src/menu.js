import './menu.css'

function menuLoad(){
 const content = document.getElementById("content");
 const menuDiv = document.createElement("div");

 const heading = document.createElement("h2");
   heading.textContent = "OUR MENU";

 const menuList= document.createElement("ul");
  const items= ["Rice", "Pounded Yam", "Spaghetti", "Beans"];
  items.forEach(item=>{
    const itemList = document.createElement("li");
    itemList.textContent = item;
     menuList.appendChild(itemList); 
  });
  
  
  menuDiv.appendChild(menuList);
  content.appendChild(heading);
  content.appendChild(menuDiv);
};

export default menuLoad;