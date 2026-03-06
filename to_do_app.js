let tasks = JSON.parse(localStorage.getItem("tasks")) || [
    {"name":"study javascript","done":false},
    {"name":"finish project","done":false}
];

let task = document.getElementById("task");
let btn = document.getElementById("btn");
let shop = document.getElementById("shop");
let search = document.getElementById("search");
let count = document.getElementById("count");

function saveTasks(){
    localStorage.setItem("tasks",JSON.stringify(tasks));
}

function renderProducts(list){

    shop.innerHTML="";

    if(!list){
        list = tasks;
    }

    list.forEach(function(t,index){

        let li=document.createElement("li");

        let left=document.createElement("div");

        let checkbox=document.createElement("input");
        checkbox.type="checkbox";
        checkbox.checked=t.done;
        checkbox.style.marginRight="8px";

        let text=document.createElement("span");
        text.textContent=t.name;

        if(t.done){
            text.style.textDecoration="line-through";
            text.style.opacity="0.6";
        }

        checkbox.addEventListener("change",function(){

            tasks[index].done=checkbox.checked;

            saveTasks();

            if(checkbox.checked){
                text.style.textDecoration="line-through";
                text.style.opacity="0.6";
            }else{
                text.style.textDecoration="none";
                text.style.opacity="1";
            }

        });

        left.appendChild(checkbox);
        left.appendChild(text);

        let right=document.createElement("div");

        let edit=document.createElement("button");
        edit.innerHTML='<i class="fa-solid fa-pen"></i>';
        edit.classList.add("btn","btn-warning","btn-sm","iconBtn");

        edit.addEventListener("click",function(){

            let newtask = prompt("Edit task:",tasks[index].name);

            if(newtask && newtask.trim()!==""){

                let exist = tasks.find(t=>t.name.toLowerCase()===newtask.trim().toLowerCase());

                if(!exist){

                    tasks[index].name=newtask.trim();

                    saveTasks();

                    renderProducts();

                }else{

                    alert("Task already exists");

                }

            }

        });

        let deleteBtn=document.createElement("button");
        deleteBtn.innerHTML='<i class="fa-solid fa-trash"></i>';
        deleteBtn.classList.add("btn","btn-danger","btn-sm","iconBtn");

        deleteBtn.addEventListener("click",function(){

            let ok=confirm("Delete this task ?");

            if(ok){

                tasks = tasks.filter((p,i)=> i!==index);

                saveTasks();

                renderProducts();

            }

        });

        right.appendChild(edit);
        right.appendChild(deleteBtn);

        li.appendChild(left);
        li.appendChild(right);

        shop.appendChild(li);

    });

    count.textContent="Total Tasks : "+tasks.length;

}

renderProducts();

btn.addEventListener("click",function(){

    let newTask = {"name":task.value,"done":false};

    if(task.value.trim()===""){

        alert("Enter a task");

    }else{

        let exist = tasks.find(t=>t.name.toLowerCase()===task.value.trim().toLowerCase());

        if(!exist){

            tasks.push(newTask);

            saveTasks();

            renderProducts();

            task.value="";

        }else{

            alert("Task already exists");

        }

    }

});

search.addEventListener("input",function(){

    let searchTask = tasks.filter(t =>
        t.name.toLowerCase().includes(search.value.toLowerCase())
    );

    renderProducts(searchTask);

});
