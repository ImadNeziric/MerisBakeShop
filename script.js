// =========================
// MERI'S BAKESHOP CAFE
// JavaScript
// =========================


document.addEventListener(
    "DOMContentLoaded",
    function(){
    
    
    const sections = document.querySelectorAll(
    ".section"
    );
    
    
    
    const reveal = () => {
    
    
    sections.forEach(section => {
    
    
    const position =
    section.getBoundingClientRect().top;
    
    
    const screen =
    window.innerHeight - 100;
    
    
    
    if(position < screen){
    
    section.style.opacity = "1";
    
    section.style.transform =
    "translateY(0)";
    
    }
    
    
    });
    
    
    };
    
    
    
    sections.forEach(section=>{
    
    section.style.opacity="0";
    
    section.style.transform=
    "translateY(40px)";
    
    section.style.transition=
    "all .8s ease";
    
    });
    
    
    
    window.addEventListener(
    "scroll",
    reveal
    );
    
    
    reveal();
    
    
    
    });