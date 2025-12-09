let countiner = document.querySelector(".continer") ;
let divs = document.querySelectorAll(".continer div") ;
// let arrOfElement = [] ;
const addElement = function(e){
    e.onclick = function(){
        if(this.dataset.count  == 1){
            let ele = this.cloneNode() ;
            countiner.appendChild(ele) ;
            this.dataset.count = 2 ;
            addElement(ele) ;
        }else{
            this.innerHTML = "you cant cloan this " ;
        }
    }
}
divs.forEach((e)=>{
    addElement(e) ;
})


