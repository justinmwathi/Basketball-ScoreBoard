let scoreHome=0
let scoreGuest=0
let scoreEl=document.getElementById("score-el")
let scoreElGuest=document.getElementById("score-el-guest")

//Add funcion(s)
function add1Point(){
    scoreHome+=1;
    scoreEl.textContent=scoreHome;
}

function add2Points(){
    scoreHome+=2;
    scoreEl.textContent=scoreHome;
}

function add3Points(){
    scoreHome+=3;
    scoreEl.textContent=scoreHome;
}
function add1PointGuest(){
    scoreGuest+=1;
    scoreElGuest.textContent=scoreGuest;
}

function add2PointsGuest(){
    scoreGuest+=2;
    scoreElGuest.textContent=scoreGuest;
}

function add3PointsGuest(){
    scoreGuest+=3;
    scoreElGuest.textContent=scoreGuest;
}