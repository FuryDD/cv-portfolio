const box2Div = document.querySelector(".box-2");
const box3Div = document.querySelector(".box-3");
const box4Div = document.querySelector(".box-4");
const porfolioButton = document.querySelector(".button-2");


function ispisTeksta(){
    const noviTekst = document.createElement("p");
    noviTekst.innerText = "Niste dobrodosli ali eto nema veze";
    if(box2Div){
        box2Div.innerHTML = "";
    };

    box2Div.appendChild(noviTekst);
    

};



function updateText(area2,area3,area4){
    if(area2 || area3 || area4){
        area2.innerHTML = "";
        area3.innerHTML = "";
        area4.innerHTML = "";
    }
};


porfolioButton.addEventListener("click", function(){
    const prviStupac = document.createElement("p");
    const drugiStupac = document.createElement("p");
    const treciStupac = document.createElement("p");

    prviStupac.innerHTML = 
    `
    <h2>Obrazovanje:<h2><br>
    <ul>
    <li>Jedan</li>
    <li>Dva</li>
    <li>Tri</li>
    </ul>
    `;

    drugiStupac.innerHTML = 
    `
    ovo je neki random tekst u drugom stucpcu

    `;

    treciStupac.innerHTML = 
    `
    <h3>Naslov neki</h3>
      <table class="table-1">
        <tr>
            <th>A</th>
            <th>B</th>
            <th>C</th>
        </tr>
        <tr>
            <td>1</td>
            <td>2</td>
            <td>3</td>
        </tr>
        <tr>
            <td>4</td>
            <td>5</td>
            <td>6</td>
        </tr>
        
    </table>
    `
    updateText(box2Div,box3Div,box4Div);
    box2Div.appendChild(prviStupac);
    box4Div.appendChild(treciStupac);
});
