let box = document.querySelector(".box") ;
let egg = document.querySelector(".egg") ;
let broken = document.querySelector(".broken") ;
let windWidth = window.innerWidth ;
let boxWidth = box.offsetWidth ;
let divScore = document.querySelector(".score") ;
let countiner = document.querySelector(".countiner") ;
let current = 4 ;
let score = 0 ;
let count = current;
let result = document.querySelector(".result") ;
let masseg = result.querySelector("p") ;

let again = result.querySelector("button")
again.onclick =function(){
    score = 0 ;
    count = current ;
    result.style.display = "none" ;
    divScore.innerHTML = `${score} : ${current}` ;
    addMore() ;
}
//530px
// undefined
// window.innerWidth
// 593
// egg.offsetWidth
// 37
// 593 - 37
// 556
// 556  -16
// 540


// 585px
// undefined
// window.innerHeight
// 649
// egg.offsetHeight
// 64
// 649 - 64
// 585


let MaxTop = window.innerHeight - egg.offsetHeight  ;

let maxAgeRight = window.innerWidth -  egg.offsetWidth  ;
let randomPostion = Math.floor( Math.random() * maxAgeRight );
egg.style.left = randomPostion + "px";
let r = 0 ;

const addMore = function(){
    randomPostion = Math.floor( Math.random() * maxAgeRight );
    r = 0; 
    let newAgg = egg.cloneNode() ;
    let img = document.createElement("img") ;
    img.src = "images/egg-removebg-preview.png" ;
    newAgg.appendChild(img);
    newAgg.style.left = randomPostion + "px";
    newAgg.style.top = 0 + "px" ;
    countiner.appendChild(newAgg);
    let id = setInterval(()=>{
    newAgg.style.top = `${r += 7}px`
    if(MaxTop <= r){
        WinOrFill(newAgg) ;
        clearInterval(id) ;
    }
    },50);
}

const WinOrFill = function(aggCarry){
    // box.offsetLeft
    // 289
    // box.style.left
    // ''
    // egg.style.left
    // '212px'
    // window.innerWidth
    // 593
    // egg.offsetWidth
    // 37
    // egg.getClientRects()
    // DOMRectList {0: DOMRect, length: 1}
    // egg.getClientRects().left
    // undefined
    // egg.getBoundingClientRect().left
    // 212
    // egg.getBoundingClientRect().right
    // 249
    // box.getBoundingClientRect().left
    // 176.5
    // box.getBoundingClientRect().right
    // 401.5

    let eggLeft = aggCarry.getBoundingClientRect().left ;
    let eggRight = aggCarry.getBoundingClientRect().right ;
    let boxLeft = box.getBoundingClientRect().left ;
    let boxRight = box.getBoundingClientRect().right ;


    if(eggLeft > boxLeft && eggRight < boxRight){
        score++ ;
        divScore.innerHTML = `${score} : ${current}` ;
    }else{
        aggCarry.style.width = 110 + "px"
        aggCarry.querySelector("img").src = "images/broken-removebg-preview.png";
    }
    setTimeout(()=>{
        aggCarry.remove() ;
    },1000) ;
    count-- ;
    console.log(count)
    if(count < 1){
        if(score >= current / 2){
              masseg.innerHTML =`counctrotin your win score ${score} : ${current}` ;
        }else{
              masseg.innerHTML =`Tray again your loss ${score} : ${current}` ;
        }
        result.style.display = "flex" ;

        return ;
    }
    addMore() ;
}
let id = setInterval(()=>{
    egg.style.top = `${r += 7}px`
    if(MaxTop <= r){
        WinOrFill(egg) ;
        clearInterval(id) ;
    }
},50);



// 384px

// window.innerWidth / 2
// 504
// box.offsetWidth / 2
// 112.5
//504 - 122 = 382
let mainright = (windWidth / 2) -  (boxWidth / 2)  ;  


// / -403px
// undefined
// box.offsetWidth / 2
// 112.5
// window.innerWidth / 2
// 504
//504 - 113 +13 
//-403
let mainleft = (boxWidth / 2) -  (windWidth / 2)  + 12;  
let x = 0;
document.addEventListener("keydown", function(e) {
    
    if (e.key === "ArrowRight") {
        if(x < mainright -10){
            x += 10 ;
        }
    }else if (e.key === "ArrowLeft") {
      if(x >= mainleft){
            x -= 10 ;
      }
    }
    box.style.transform = `translate(calc(-50% + ${x}px), 37px)`;
    console.log(box.postion)
});


