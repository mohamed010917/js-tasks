let game = document.querySelector(".birdGame");

class Bird{
    constructor(img ){
        this.img = img ;
        this.create() ;
        this.firstPostion() ;
        this.move() ;      
        this.id ;        
    
    }

    create(){
        let bird = document.createElement("div") ;
        bird.classList.add('img' , 'bird') ;
        game.appendChild(bird) ;
        let imgElement = document.createElement("img") ;
        imgElement.src = this.img ;
        bird.appendChild(imgElement) ;
        this.bird = bird ;
    }

    firstPostion(){
        let MaxTop = window.innerHeight / 2 - this.bird.offsetHeight  ;
        let MaxRight = window.innerWidth / 2 -  this.bird.offsetWidth  ;
        let PostionTop = Math.floor( Math.random() * MaxTop );
        let PostionRight = Math.floor( Math.random() * MaxRight );
        this.PostionRight = PostionRight ;

        this.bird.style.top = PostionTop + "px";
    }

    move(){
        let r = this.PostionRight ;
        this.bird.style.right = r + "px";
        let MaxRight = window.innerWidth  -  this.bird.offsetWidth  ;
        let id = setInterval(()=>{
            r += 10;
         
            this.bird.style.right = r + "px";
            if(r > MaxRight){
                clearInterval(id) ;
                this.bird.remove() ;
            }
        },100)
        this.id = id ;
    }
}


class Game{
    
    constructor( count){
        this.cur  = count ;
        this.count= count;
        this.scoreLos = 0;
        this.scoreWin = 0 ;                 
    }

    start(){
        this.creatBirds() ;
    }
    
    creatBirds(){
     let id = setInterval(()=>{
            let bird =  new Bird("images/testbird-removebg-preview.png" , () => this.loss() ) ;
            this.count-- ;
            let me = this ;
            bird.bird.onclick = function(){
                this.querySelector("img").src = "images/kill-removebg-preview.png" ; 
                let g = 0 ;
                let kill = setInterval(()=>{
                    g++ ;
                    this.style.transform = `rotate(${g*20}deg)` ;
                 this.style.top = (parseInt(this.style.top) || 0) + (g*5) + "px" ; 
                    if(g > 10){
                        clearInterval(kill) ;
                        this.remove() ;
                    }
                },100)
                this.style.pointerEvents= 'none';
                me.win() ;
            }
            console.log(bird) ;
            console.log(bird) ;
            if(this.count <= 0){
                clearInterval(id) ;
                setTimeout(()=>{
                    this.finsh() ;
                },3000);

                
            }
        },2000) ;
        this.id = id ;
    }
    win(){
        this.scoreWin +=1 ;
        document.querySelector(".score") .innerText = ` ${this.cur} : win ${this.scoreWin}` ;
    }

    finsh(){
        let score =  document.querySelector(".result") ;
         let p =  document.querySelector(".result p") ;
         let button =  document.querySelector(".result button") ;
        if(this.scoreWin < this.cur / 2 ){
            p.innerText = "oh your Loos try again" ;
        }else{
            p.innerText = "your win play again" ; ;
        }
       score.style.display = "flex" ;
       button.onclick = ()=>{
            this.agin() ;
       }

    }


    agin(){
        this.count = this.cur ;
        this.scoreWin = 0 ;
        let score =  document.querySelector(".result") ;
        score.style.display = "none" ;
        this.start();

    }

}


new Game(3).start() ;