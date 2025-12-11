
// for button
function changebg(){
    let r=Math.trunc( Math.random()*255);
    let g=Math.trunc(Math.random()*255);
    let b=Math.trunc(Math.random()*255);

    let body_bg=document.querySelector('body');
    body_bg.style.cssText =`background-color:rgb (${r},${g},${b})`

    let h2_bg=document.querySelector('h2');
    h2_bg.innerHTML=`RGB(${r},${g},${b})`


}
let mode=document.querySelector('#mode');
let body=document.querySelector('body');
let premode='light';

mode.addEventListener('click',()=>{
    if(premode=='light'){
        premode='dark';
        body.classList.add('dark');
        body.classList.remove('light');
    }else{
        premode='light';
        body.classList.add('light');
        body.classList.remove('dark');
    }
    console.log(premode);
})






// console.log('Good Morning ,Mvit!!');//to dsiplay any thing
// var name='prasad';
// let city='Bengaluru';
// const number=1;
// let state= {state: ' Karnatka ',capital:' Bengaluru '}
// console.log(name,city,number,state);
// let age=12;
// if(age>18){
//     console.log('adult!')
// }else{
//     console.log('Minor!')
// }
// if (state='Karnataka'){
//     console.log('you are not in bengaluru')
// }

// for only function any statement use ';'  

// Declarative function 

// function Greet(){
//     var Name='Rohit';
//     console.log('Hell0 !,How are you ' + Name);
// }
// Greet();// you can declare before the defining the functio or aftere u can call the function

//Expression function 

// const add=function(a,b){
//     return a+b;
// }
// console.log(add(5,7));// in Expression function u cant call before the defing function

//Arrow function

// const greet=(name)=>{
//     return 'Hell0! How are You '+ name;
// };
// console.log(greet('prasad'));

//callback function

// setTimeout(function (){
//     console.log('Done !')
// },1000 );


// Document Object Model(DOM) // give tree like structure

 
//Document
//object
//Ways of fetchiing the ojects or Element
//getElementbyId
//getElementByTagName
//getElementByClassName
//querySelector
//querySelectorAll
 
 //Query Selector
 //document.querySelector('#Text')//select one 

//BY ID
//  const p=document.getElementById('Text');
//  p.style.color='red';
//  p.style.fontsize='20px';
//  p.style.background='yellow';

 //By TagName 
//  const p=document.getElementsByTagName('Text');
//  p.style.color='red';
//  p.style.fontsize='20px';
//  p.style.background='yellow';


