const input = document.querySelector('#addtodo');
const addbtn = document.querySelector('.addbutton');
const tasklist = document.querySelector('#taskList');

addbtn.addEventListener('click', function () {
    const ul = document.querySelector('ul');
    const li = document.createElement('li');
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    
    li.append(checkbox);

    checkbox.addEventListener('change', function () {
    if (checkbox.checked) {
        li.classList.add('completed');
        console.log('Task completed');
    } else {
        li.classList.remove('completed');
        console.log('Task active');
    }
});

    const text = document.createElement('span');
    text.innerText = input.value;
    li.append(text);

    
    li.style.fontSize="15px";
    li.style.paddingLeft="15px";
    const del = document.createElement('button');
    del.innerText="delete";
    del.style.alignItems = "center";
    li.style.display = "flex";
    li.style.justifyContent = "space-between";
    li.style.alignItems = "center";

    del.addEventListener('click', function() {
        li.remove();
    })

    del.setAttribute('class','addbutton');
    li.append(del);
    ul.append(li);
    input.value="";
});

const allbtn = document.querySelector('.all');
const activebtn = document.querySelector('.active');
const completebtn = document.querySelector('.completed');

allbtn.addEventListener('click', function(){
    const task = document.querySelectorAll('#taskList li');
    for(let i=0;i<task.length;i++){
        task[i].style.display = 'flex';
    }
})

activebtn.addEventListener('click', function(){
    const task = document.querySelectorAll('#taskList li');
    for (let i = 0; i < task.length; i++) {
        if (!task[i].classList.contains('completed')) {
            task[i].style.display = 'flex';
        } else {
            task[i].style.display = 'none';
        }
    }
});

completebtn.addEventListener('click', function () {
    const task = document.querySelectorAll('#taskList li');

    for (let i = 0; i < task.length; i++) {
        if (task[i].classList.contains('completed')) {
            task[i].style.display = 'flex';
        } else {
            task[i].style.display = 'none';
        }
    }
});




