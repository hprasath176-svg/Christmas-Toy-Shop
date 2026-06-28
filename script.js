var row2=document.getElementById("productsname")
let products1=document.getElementById("products1")
var products2=document.getElementById("products2")
var products3=document.getElementById("products3")
var products4=document.getElementById("products4")
var products5=document.getElementById("products5")
function showproducts1(){
    document.getElementById("products1").style.display="block";
     document.getElementById("products1").style.display="flex";
      document.getElementById("products2").style.display="none";
       document.getElementById("products3").style.display="none";
        document.getElementById("products4").style.display="none";
         document.getElementById("products5").style.display="none";
}
function showproducts2(){
    document.getElementById("products2").style.display="block";
     document.getElementById("products2").style.display="flex";
      document.getElementById("products1").style.display="none";
       document.getElementById("products3").style.display="none";
        document.getElementById("products4").style.display="none";
         document.getElementById("products5").style.display="none";
}
function showproducts3(){
    document.getElementById("products3").style.display="block";
     document.getElementById("products3").style.display="flex";
      document.getElementById("products2").style.display="none";
       document.getElementById("products1").style.display="none";
        document.getElementById("products4").style.display="none";
         document.getElementById("products5").style.display="none";
}
function showproducts4(){
    document.getElementById("products4").style.display="block";
     document.getElementById("products4").style.display="flex";
     document.getElementById("products2").style.display="none";
       document.getElementById("products3").style.display="none";
        document.getElementById("products5").style.display="none";
         document.getElementById("products1").style.display="none";
}
function showproducts5(){
    document.getElementById("products5").style.display="block";
     document.getElementById("products5").style.display="flex";
      document.getElementById("products2").style.display="none";
       document.getElementById("products3").style.display="none";
        document.getElementById("products4").style.display="none";
         document.getElementById("products1").style.display="none";
}
function loginshow(){
    document.getElementById("login1").style.display="block"
}
function submit(){
    let input1=document.querySelector(".input1")
   let input2=document.querySelector(".input2")
   input1val=input1.value;
   input2val=input2.value;
    if(input1val=="" || input2val==""){
        alert("Please fill the fields")
    }
    else{
        document.getElementById("login1").style.display="none"
    }
}
function addcart(){
    alert("your item is added")
}
window.addEventListener("scroll", function () {
    let navbar1 = document.getElementById("navbar1");
    let navbar2 = document.getElementById("navbar2");

    if (window.scrollY >= 500) {
        navbar1.style.display = "none";
        navbar2.style.display = "block";
    } else {
        navbar1.style.display = "block";
        navbar2.style.display = "none";
    }
});

