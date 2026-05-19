const ul=document.querySelector(".todo ul");
let date=()=>{return `${new Date().getDate()}.${new Date().getMonth()+1}.${new Date().getFullYear()}.${new Date().getHours()}.${new Date().getMinutes()}.${new Date().getSeconds()}`;}
console.log(date);
let inp=document.getElementById("input-text");
const counter=(()=>{
    let count=0;
    return ()=>{
        return ++count;
    };
})();
const addTodo=(id,name,checked=false)=>{
    newItem=[id,name,checked];
    let currentItems=JSON.parse(localStorage.getItem('allToDo'))||[];
    currentItems.push(newItem);
    localStorage.setItem('allToDo',JSON.stringify(currentItems));
}
const modifyTodo=(id,name,checked)=>{
    let currentItems=JSON.parse(localStorage.getItem('allToDo'))||[];
    for (let i = 0; i < currentItems.length; i++) {
       if(currentItems[i][0]===id){
        currentItems[i][1]=name;
        currentItems[i][2]=checked;
       }    
    }
    localStorage.setItem('allToDo',JSON.stringify(currentItems));
}
const deleteTodo=(id)=>{
    let currentItems=JSON.parse(localStorage.getItem('allToDo'))||[];
    currentItems = currentItems.filter(item => item[0] !== id);    
    localStorage.setItem('allToDo',JSON.stringify(currentItems));
}
const createToDo= (id,inp,check=false)=>{
    let li=document.createElement("li");
    let nameDiv=document.createElement("div");
    nameDiv.classList.add("name");
    let input=document.createElement("input");
    input.type="checkbox";
    input.checked=check;
    input.id=id;
    input.classList.add("checkbox");
    let label=document.createElement("label");
    label.htmlFor=id;
    label.textContent=inp;
    let iconDiv=document.createElement("div");
    iconDiv.classList.add("icon");
    let trash=document.createElement("i");
    trash.classList.add("fa-solid","fa-trash");
    let edit=document.createElement("i");
    edit.classList.add("fa-solid","fa-pencil");
    let tick=document.createElement("i");
    tick.classList.add("fa-solid","fa-check");
    ul.appendChild(li);
    li.appendChild(nameDiv);
    nameDiv.appendChild(input);
    nameDiv.appendChild(label);
    li.appendChild(iconDiv);
    iconDiv.append(tick);
    iconDiv.append(edit);
    iconDiv.append(trash);
    tick.style.display="none";
    trash.addEventListener("click",()=>{
        li.remove();
        deleteTodo(input.id);
    });
    tick.addEventListener("click",()=>{
        label.contentEditable=false;
        input.disabled=false;
        tick.style.display="none";
        modifyTodo(input.id,label.textContent,input.checked);
    });
    edit.addEventListener("click",()=>{
        input.disabled=true;
        label.contentEditable=true;
        tick.style.display="inline";
        label.focus();
    });
    if(input.checked){
        label.classList.add("checked");
        edit.style.display="none";
    }
    input.addEventListener("change",(e)=>{
        if(e.target.checked){
            console.log("checked");
            label.classList.add("checked");
            edit.style.display="none";
        }
        else{
            edit.style.display="inline";
            console.log("unchecked");
            label.classList.remove("checked"); 
        }
        modifyTodo(input.id,label.textContent,input.checked);
    });
    label.addEventListener("keydown",(e)=>{
        if(e.key==="Enter"){
            e.preventDefault();
            tick.click();
        }
    });
}
const addBtn=document.querySelector("#add-btn");
addBtn.addEventListener("click",()=>{
    let text=inp.value;
    if(text.trim()!==""){
        let count=counter();
        let id=`todo${date()}.${count}`;
        createToDo(id,text);
        addTodo(id,text);
    }
    console.log(text);
    inp.value="";
});
inp.addEventListener("keydown",(e)=>{
    if(e.key==="Enter"){
        addBtn.click();
    }
});
window.addEventListener("load",()=>{
    const currentItems=JSON.parse(localStorage.getItem('allToDo')) || [];
    currentItems.forEach(toDo => {
        createToDo(toDo[0],toDo[1],toDo[2])
    });
});