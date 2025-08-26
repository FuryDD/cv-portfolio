const box1Div = document.querySelector(".box-1");
const box2Div = document.querySelector(".box-2");
const box3Div = document.querySelector(".box-3");
const box4Div = document.querySelector(".box-4");
const porfolioButton1 = document.querySelector(".nav-drop-1");
const porfolioButton2 = document.querySelector(".nav-drop-2");
const porfolioButton3 = document.querySelector(".nav-drop-3");
const homeButton = document.querySelector(".navHome");

import { eduFirstColumn 
    } from "./education.js";

import { skillsLanguages,
         skillsLanguagesCol2,
         skills
     } from "./skills.js";

import { additionalDev, volunteeringAndHobbies } from "./additionalDev.js";

import { welcomeDiv } from "./homePage.js";

function loadHomePage() {
    updateText(box2Div,box3Div,box4Div);
    updateDivs();
    
    box1Div.style.display = "none";
    box2Div.style.display = "none";
    box4Div.style.display = "none";

    box3Div.appendChild(welcomeDiv);
};

window.addEventListener("DOMContentLoaded", () => {
    loadHomePage();
});




function updateText(area2,area3,area4){
    if(area2 || area3 || area4){
        area2.innerHTML = "";
        area3.innerHTML = "";
        area4.innerHTML = "";
        
    }
};


homeButton.addEventListener("click", loadHomePage);


porfolioButton1.addEventListener("click", function(){
      
        updateDivs();
        updateText(box2Div,box3Div,box4Div);
        box3Div.style.display= "none";
        box4Div.style.display= "none";

        box2Div.appendChild(eduFirstColumn);
        
        
    
});

porfolioButton2.addEventListener("click", function(){
    updateDivs();
    updateText(box2Div,box3Div,box4Div);
    
    getSkills(skills, box2Div);

    box4Div.appendChild(skillsLanguages);
    box3Div.appendChild(skillsLanguagesCol2);
    
});

porfolioButton3.addEventListener("click", function(){

    updateDivs();
    updateText(box2Div,box3Div,box4Div);
    
    box3Div.style.display = "none";

    box2Div.appendChild(additionalDev);
    box4Div.appendChild(volunteeringAndHobbies);
    
    
    
});



function updateDivs(){
    if(box2Div.style.display === "none" || box3Div.style.display === "none" || box4Div.style.display === "none" || box1Div.style.display ==="none"){
        box1Div.style.display = "flex";
        box2Div.style.display = "flex";
        box3Div.style.display = "flex";
        box4Div.style.display = "flex";
    }
};

function getSkills(skills, targetDiv) {

    const container = document.createElement("div");
    container.classList.add("skill-list");

    const skillHeadline = document.createElement("h2");
    skillHeadline.textContent = "Skills";
    skillHeadline.classList.add("skill-list-title");

    const ul = document.createElement("ul");
    
     skills.forEach((skill,index) => {
        
    if(index %2 == 0) {
        const li = document.createElement("li");
        li.textContent = skill;
        li.classList.add("even");
        ul.appendChild(li);
    } else {
        const li = document.createElement("li");
        li.textContent = skill;
        ul.appendChild(li);
    }
    
        
    });
    container.appendChild(skillHeadline);
    container.appendChild(ul);
    targetDiv.appendChild(container);
};






