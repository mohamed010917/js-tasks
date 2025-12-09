let name = document.querySelector("#name") ;
let gread = document.querySelector("#gread") ;
let department = document.querySelector(".radio") ;
let submit = document.querySelector("#added") ;
let filter = document.querySelector("#filter") ;
let sort = document.querySelector("#sort") ;
let table = document.querySelector("table") ;
let body = document.querySelector("table tbody") ;
let formError = document.querySelector("#formerror") ;



class Student{
    static students  = [   ] ;

    constructor(name , gread , department){
        this.name = name ;
        this.gread = gread ;
        this.department = department ;
        this.addStudent() ;

    }


    static renderTable(){
        body.innerHTML = "" ;
        let arr = Student.students ;

        // filtering
        console.log(filter.value);
        if(filter.value == 1){
            arr = arr ;
        }else if(filter.value == 2){
            arr = arr.filter((e)=>e.gread < 60) ;
        }else{
            arr = arr.filter((e)=>e.gread >= 60) ;
        }

        // sorting

        if(sort.value == "name"){
            arr.sort( (a,b)=>{
            if(a.name.toLowerCase() < b.name.toLowerCase()){
                return -1;
            }else if(a.name.toLowerCase() > b.name.toLowerCase()){
                return 1;
            }else{
            return 0 ;
            }
        });;
        }else if(sort.value == "gread") {
            arr.sort((a,b)=> a.gread - b.gread);
        }

        arr.forEach((e)=>{
            Student.addRow(e) ;
        })
    }


    static addRow(student){
        let tr = document.createElement("tr");
        body.appendChild(tr);
        for(let i in student){
            let name = document.createElement("td");
            name.innerText = student[i] ;
            tr.appendChild(name);
        }

        let del = document.createElement("button");
        del.innerText = 'Delete' ;
        tr.appendChild(del);
        del.onclick = function(){
            this.students = Student.students.filter((e) => e.name != student.name) ;
            tr.remove() ;
        }
        tr.classList.add(student.department) ;
    }


     addStudent(){
    
        let e = false ;
        if(this.name.length < 1 || this.name == undefined){
            formError.innerHTML = "you cant add empty data please try again" ;
            e = true ;
        }
        if(Student.students.find((e)=>e.name == this.name)){
            formError.innerHTML = "this is is alerdy here" ;
            e = true ;

        }
      
        if(this.gread < 0 || this.gread  > 100 || this.gread .length < 1 || isNaN(this.gread )){
            formError.innerHTML = "gread must be bottom 0 to 100" ;
            e = true ;
        }
        if(e){
            formError.classList.add("show");
            setTimeout(()=>{
                formError.classList.remove("show");
            },4000)
            return ;
        }
        Student.students.push(this) ;
        Student.renderTable(this);
    }


}

for(let i = 0 ; i < 20 ; i++){
    Student.students.push( new Student("student"+i , Math.floor(Math.random() * 101) , i % 2 == 0 ? "frontend" : "backend" ) ) ;
}


submit.onclick = function(event){
    event.preventDefault() ;
    let track = document.querySelector(".radio input:checked") ;
    if(!track){
        formError.innerHTML = "please chose track" ;
            formError.classList.add("show");
            setTimeout(()=>{
                formError.classList.remove("show");
            },4000)
            return ;
    }
    const studentObj = new Student(name.value ,gread.value , track.value) ;
}



filter.onchange = Student.renderTable;





sort.onchange = Student.renderTable ;