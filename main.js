const ul=document.querySelector(".todo ul");
let inp=document.getElementById("input-text");
const counter=(()=>{
    let count=0;
    return ()=>{
        return ++count;
    };
})();
const createToDo= (inp)=>{
    let li=document.createElement("li");
    let nameDiv=document.createElement("div");
    nameDiv.classList.add("name");
    let input=document.createElement("input");
    input.type="checkbox";
    let count=counter()
    input.id=`todo${count}`;
    input.classList.add("checkbox");
    let label=document.createElement("label");
    label.htmlFor=`todo${count}`;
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
    });
    tick.addEventListener("click",()=>{
        label.contentEditable=false;
        input.disabled=false;
        tick.style.display="none";
    });
    edit.addEventListener("click",()=>{
        input.disabled=true;
        label.contentEditable=true;
        tick.style.display="inline";
        label.focus();
    });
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
        createToDo(text);
    }
    console.log(text);
    inp.value="";
});
inp.addEventListener("keydown",(e)=>{
    if(e.key==="Enter"){
        addBtn.click();
    }
});

