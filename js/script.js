const projectsButton = document.querySelector(".navProjects");
const aboutMeButton = document.querySelector(".navAboutMe");
const animatedText1 = document.querySelector(".animatedText-1");


import { box1Div,
         box2Div,
         box3Div,
         box4Div,
         porfolioButton1,
         porfolioButton2,
         porfolioButton3,
         homeButton,
         updateText,
         updateDivs
 } from "./common.js";

import { eduFirstColumn } from "./education.js";

import { skillsLanguages,
         skillsLanguagesCol2,
         skills
     } from "./skills.js";

import { additionalDev, volunteeringAndHobbies } from "./additionalDev.js";

import { welcomeDiv } from "./homePage.js";

import { myDesc } from "./aboutMe.js";

// import lottie from "lottie-web";





function loadHomePage() {
    updateText(box2Div,box3Div,box4Div);
    updateDivs();
    
     box1Div.style.display = "none";
     box2Div.style.display = "none";
     box4Div.style.display = "none";


    box3Div.appendChild(welcomeDiv);

    // lottie.loadAnimation({
    // container: document.getElementById("lottie-container"),
    // renderer: "svg",
    // loop: true,
    // autoplay: true,
    // path: "../mutlimedija/animation/rocketInSpace.json"
    // });
};

window.addEventListener("DOMContentLoaded", () => {
    loadHomePage();
});



homeButton.addEventListener("click", loadHomePage);


porfolioButton1.addEventListener("click", function(){
      
        updateDivs();
        updateText(box2Div,box3Div,box4Div);
       
        
        box3Div.style.display = "none";
        box4Div.style.display = "none";
        
        
        
        box2Div.appendChild(eduFirstColumn);
        
        
    
});

porfolioButton2.addEventListener("click", function(){
    updateDivs();
    updateText(box2Div,box3Div,box4Div);
    

    getSkills(skills, box2Div);

    box4Div.appendChild(skillsLanguages);
    box3Div.appendChild(skillsLanguagesCol2);

    // triggerAnimation(box3Div);
    // triggerAnimation(box4Div);
    
});

porfolioButton3.addEventListener("click", function(){
    
    updateDivs();
    updateText(box2Div,box3Div,box4Div);
    
    
    box3Div.style.display = "none";
    

    box2Div.appendChild(additionalDev);
    box4Div.appendChild(volunteeringAndHobbies);

 
    // triggerAnimation(box1Div);
    // triggerAnimation(box2Div);
    // triggerAnimation(box4Div);
    
    
});

projectsButton.addEventListener("click", function(){
    updateText(box2Div,box3Div,box4Div);
    updateDivs();
    
   box1Div.style.display = "none";
   box2Div.style.display = "none";
   box3Div.style.display = "none";

});

aboutMeButton.addEventListener("click", function(){
    updateText(box2Div,box3Div,box4Div);
    updateDivs();

    box1Div.style.display = "none";
    box3Div.style.display = "none";
    box4Div.style.display = "none";
    

    box2Div.appendChild(myDesc);

});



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

animatedText1.addEventListener("animationend", (e) => {
    if(e.animationName === "typing") {
        animatedText1.style.borderRight = "none";
    }
});


//  function triggerAnimation(element) {

//     element.classList.remove("appear", "active");
//      void element.offsetWidth;
     
//           element.classList.add("appear");
//      requestAnimationFrame(() => {
         
//          element.classList.add("active");
//      });


//      setTimeout(() => {
        
//          element.classList.remove("appear","active");
//      }, 1310);
//  };

// function triggerAnimation(element) {
//   
//   element.classList.remove("appear", "active");

//   
//   void element.offsetWidth;

//   
//   element.classList.add("appear", "active");

//  
//   element.addEventListener("transitionend", function handler(e) {
//     if (e.propertyName === "opacity") {
//       element.classList.remove("appear", "active");
//       element.removeEventListener("transitionend", handler);
//     }
//   });
// }


// function showBox(box) {
//     // prvo ga učini vidljivim
//     box.classList.remove("hidden");
//     box.classList.add("visible");

//     // resetiraj animaciju
//     box.classList.remove("active");
//     void box.offsetWidth; // trik da se reflow odradi i animacija krene ispočetka

//     // dodaj appear pa aktiviraj
//     box.classList.add("appear");
//     setTimeout(() => {
//         box.classList.add("active");
//     }, 1050);
// }

// function hideBox(box) {
//     box.classList.remove("visible");
//     box.classList.add("hidden");
// }

