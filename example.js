const menuToggel = document.querySelector(".menu-toggle");
const navbarList = document.querySelector(".navbar-list");

if(menuToggel && navbarList){


    const closeMenu = () => {
        menuToggel.setAttribute("aria-expanded" , "false");
        menuToggel.setAttribute("aria-lable" , "open navigation menu");
        navbarList.classList.remove("is-open")
    }


    menuToggel.addEventListener("click", () => {
        
    })
}