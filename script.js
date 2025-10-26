const UpperCase="ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const Number="0123456789"
const symbol="!@#$%^&*?<>{}"
const LowerCase="abcdefghijklmnopqrstuvwxyz"
const allChars=UpperCase+Number+symbol+LowerCase

const button=document.querySelector("button")
const length=12
button.addEventListener("click",function(){
     let input=document.querySelector("input")
    let password=""
    password+=UpperCase[Math.floor(Math.random()*UpperCase.length)]
    password+=LowerCase[Math.floor(Math.random()*LowerCase.length)]
    password+=symbol[Math.floor(Math.random()*symbol.length)]
   password+=Number[Math.floor(Math.random()*Number.length)]
   if(length>password){
     input.value=allChars[Math.floor(Math.random()*allChars.length)]
   }
   else{
    input.value=password
   }
})
function copyPassword(){
    password.select();
    password.excCommand()
}
