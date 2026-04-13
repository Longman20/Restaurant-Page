import "./home.css";

function homeLoad(){
    const content= document.getElementById("content");
    const home= document.createElement("div");

    const heading= document.createElement("h1");
    heading.textContent= "BIG PLACE";
    const welcome = document.createElement("p");
    welcome.textContent="WELCOME TO OUR PRESTIGIOUS RESTAURANT";
    welcome.id = 'headingCont';
    const welcomeWord= document.createElement("p");
    welcomeWord.textContent="The best place to refuel that heavenly engine";

    home.appendChild(heading);
    home.appendChild(welcome);
    home.appendChild(welcomeWord);
    content.appendChild(home);
    
}

export default homeLoad;