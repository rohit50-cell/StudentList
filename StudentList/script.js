function addstudent(){
    let input=document.querySelector('#input');
    let name=input.value.trim();
    let li=document.createElement('li')// Creating the list element for viewing the student list
    
    let span=document.createElement('span');
    span.innerText=name;
//Delete function 
    let del=document.createElement('button');
    del.innerText='DEL';
    del.onclick=function(){
        li.remove();
    }

    li.appendChild(span);
    li.appendChild(del);
    document.querySelector('#List').appendChild(li);

    input.value = '';
}