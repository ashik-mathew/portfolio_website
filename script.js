// Loader
setTimeout(()=>{ document.getElementById("loader").style.display="none"; },800);

// Mobile Menu
document.getElementById("hamburger").onclick=()=>{
 document.getElementById("menu").classList.toggle("show");
};

// Typing Effect
let text="Ashik Mathew",i=0;
(function type(){
 if(i<text.length){document.getElementById("typed").innerHTML+=text[i];i++;setTimeout(type,80);}
})();

// Resume Download
function downloadResume(){
    const link=document.createElement("a");
    link.href="Ashik_Mathew_Resume.pdf";
    link.download="Ashik_Mathew_Resume.pdf";
    link.click();
}

// Reveal on scroll
function revealScroll(){
 document.querySelectorAll(".reveal").forEach(e=>{
 if(e.getBoundingClientRect().top < window.innerHeight-100) e.classList.add("active");
});
}
window.addEventListener("scroll",revealScroll);revealScroll();
