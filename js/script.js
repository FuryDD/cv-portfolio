const box2Div = document.querySelector(".box-2");
const box3Div = document.querySelector(".box-3");
const box4Div = document.querySelector(".box-4");
const porfolioButton1 = document.querySelector(".nav-drop-1");
const porfolioButton2 = document.querySelector(".nav-drop-2");

import {eduThirdColumn, 
        eduFirstColumn 
    } from "./education.js";

import { skillsLanguages,
         skillsLanguagesCol2,
         skills
 } from "./skills.js";


function ispisTeksta(){
    const noviTekst = document.createElement("p");
    noviTekst.innerText = "Niste dobrodosli ali eto nema veze";
    updateText(box2Div,box3Div,box4Div);
    box4Div.style.display = "none";
    console.log("Radim");



    box2Div.appendChild(noviTekst);
};




function updateText(area2,area3,area4){
    if(area2 || area3 || area4){
        area2.innerHTML = "";
        area3.innerHTML = "";
        area4.innerHTML = "";
    }
};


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





function updateDivs(){
    if(box2Div.style.display === "none" || box3Div.style.display === "none" || box4Div.style.display === "none"){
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
    
     skills.forEach(skill => {
        const li = document.createElement("li");
        li.textContent = skill;
        ul.appendChild(li);
        
    
        
    });
    container.appendChild(skillHeadline);
    container.appendChild(ul);
    targetDiv.appendChild(container);
};






