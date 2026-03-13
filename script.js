let terms=[]

function saveTerm(){
    let term=document.getElementById('input').value.trim(); 
    let definition=document.getElementById('definition').value.trim()
    if(term ==='' || definition === ''){
        alert("Please enter both a term and definition")
    }
    let obj={
        term:term,
        definition:definition
    }
    terms.push(obj)
    console.log(terms)
    document.getElementById('input').value=""
    document.getElementById('definition').value=""
}

function displayCards(){
    let html='';
    for(let i=0; i<terms.length;i++){
        
        html +=`
        <div class="card" onclick="flipCard(${i})">
            <div class="card" id="card${i}">
                <div class="card-face card-front">
                    <h2>${terms[i].term}</h2>
                </div>

                <div class="card-face card-back">
                    <p>${terms[i].definition}</p>
                </div>
            </div>
        </div>`
   
    }
         document.getElementById("displayArea").innerHTML = html
}




function flipCard(index){
      
            let  card= document.getElementById("card" + index);
            console.log(card);
            if(card.style.transform === "rotateY(180deg)"){
                card.style.transform= 'rotateY(0deg)';
            }
            else{
                card.style.transform= 'rotateY(180deg)';
            }

          
        
}
function clearCards(){
     document.getElementById("displayArea").innerHTML = ' '
     terms = []
     console.log(terms)
}