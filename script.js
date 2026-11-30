let regneStykke = document.getElementById("regneStykke");
let plusPå;
let minusPå;
let gangePå;
let delePå;


let regneTypeTegn;





let runde;
let svar;


// Check box




function start(){
    runde = 0;
    nesteRunde()
}


function svarTest(i){
    if (svar+ "" === i)
        {
        console.log("riktig svar")
        nesteRunde()
        document.getElementById("svar").value = '';

    }else 
        {
        console.log("feil svar")

    }
}


const pluss = document.getElementById('pluss');
pluss.addEventListener('change', function() {
  if (this.checked) {
    plusPå = true
    console.log(plusPå)
  } else {
    plusPå = false
    console.log(plusPå)
  }
});
const minus = document.getElementById('minus');
minus.addEventListener('change', function() {
  if (this.checked) {
    minusPå = true
  } else {
    minusPå = false
  }
});
const dele = document.getElementById('dele');
dele.addEventListener('change', function() {
  if (this.checked) {
    delePå = true
  } else {
    delePå = false
  }
});
const gange = document.getElementById('gange');
gange.addEventListener('change', function() {
  if (this.checked) {
    gangePå = true
  } else {
    gangePå = false
  }
});

function nesteRunde(){
    if (runde === undefined){return;}
    runde++
    let tall1 = Math.floor(Math.random()*9)+1;
    let tall2 = Math.floor(Math.random()*9)+1;
    let regnestatus = true;
    if (!plusPå && !minusPå &&!gangePå && !delePå){
        console.log("error");
        return
    }
    while(regnestatus){
        let regneTypeBestemmer = Math.floor(Math.random()*4)+1;
        console.log("e" + regneTypeBestemmer)
        
        if (regneTypeBestemmer === 1 && plusPå)
            {
            svar = tall1+tall2;
            regneTypeTegn = "+"
            regnestatus = false;

        }else if (regneTypeBestemmer === 2 && minusPå)
            {
            regneTypeTegn = "-";
            svar = tall1-tall2;
            regnestatus = false;

        }else if (regneTypeBestemmer === 3 && gangePå)
            {
            svar = tall1*tall2;
            regneTypeTegn = "×"
            regnestatus = false;

        }else if (regneTypeBestemmer === 4 && delePå)
            {
            while(regnestatus)
                {
                svar = tall1/tall2;
                if (svar != Math.floor(svar) || !isFinite(svar))
                    {
                    tall1 = Math.floor(Math.random()*9)+1;
                    tall2 = Math.floor(Math.random()*9)+1;
                    svar = tall1/tall2;
                    continue
                };
                regneTypeTegn = "÷";
                regnestatus = false;
            };
        };
    };
    console.log("Stykke: " + tall1 + " "+ regneTypeTegn +" "+tall2)
    console.log("Svar: "+svar)
    regneStykke.innerHTML = tall1 + " "+ regneTypeTegn +" "+tall2 + " = "
}











var input = document.getElementById("svar");
input.addEventListener("keypress", function(event) {
  if (event.key === "Enter") {
    svarTest(document.getElementById("svar").value);
  }
});
