const toggleBtn = document.querySelector(".toggle-btn"),
lockIcon = document.querySelector(".icon i");

toggleBtn.addEventListener("click",()=>{
    toggleBtn.classList.toggle("active");
    if(toggleBtn.classList.contains("active")){
        lockIcon.textContent = "lock";
    }else{
        lockIcon.textContent = "lock_open";
    }
})