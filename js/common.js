export const box1Div = document.querySelector(".box-1");
export const box2Div = document.querySelector(".box-2");
export const box3Div = document.querySelector(".box-3");
export const box4Div = document.querySelector(".box-4");
export const porfolioButton1 = document.querySelector(".nav-drop-1");
export const porfolioButton2 = document.querySelector(".nav-drop-2");
export const porfolioButton3 = document.querySelector(".nav-drop-3");
export const homeButton = document.querySelector(".navHome");
export const profilePhoto = document.createElement("div");




export function updateText(area2,area3,area4){
    if(area2 || area3 || area4){
        area2.innerHTML = "";
        area3.innerHTML = "";
        area4.innerHTML = "";
        
    }
};


 export function updateDivs(){

        
      if(box2Div.style.display === "none" || box3Div.style.display === "none" || box4Div.style.display === "none" || box1Div.style.display ==="none"){
          
          box1Div.style.display = "flex";
          box2Div.style.display = "flex";
          box3Div.style.display = "flex";
          box4Div.style.display = "flex";
          
       }  
          playFadeIn(box1Div);
          playFadeIn(box2Div);
          playFadeIn(box3Div);
          playFadeIn(box4Div);
       
        
      
 };

function resetFadeIn(element) {
    element.classList.remove("fade-in-text");
   
}

function triggerFadeIn(element) {
    element.classList.add("fade-in-text");
}

function playFadeIn(element) {
    resetFadeIn(element);

    setTimeout(() => {
        triggerFadeIn(element);
    },1);
   
}

profilePhoto.innerHTML = `<img src="./mutlimedija/me.jpg" alt="personal photo">`;