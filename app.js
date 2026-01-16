const addTodo=document.getElementById("addTodo");
const addText=document.getElementById("addText");
const allDelete=document.getElementById("allDelete")

addTodo.addEventListener('click', function() {
    const input=document.getElementById("input");
    const taskText = input.value;

    if(taskText === "") return;
    
    const li =document.createElement("li");
    const span=document.createElement("span");
    span.textContent=taskText;

    span.onclick=()=>{
    span.classList.toggle("completed");   
    }

    const dltBtn=document.createElement("Delete");
    dltBtn.textContent="Delete";
    dltBtn.className="Delete-Btn";
    dltBtn.onclick=()=> li.remove();


    allDelete.addEventListener('click', ()=>{
        addText.innerHTML='';
    })

   


    li.appendChild(span)
    li.appendChild(dltBtn)

    // document.getElementById("addText").appendChild(li);
    addText.appendChild(li)
     input.value="";
})