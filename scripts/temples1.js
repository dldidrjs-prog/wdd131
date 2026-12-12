const today = new Date();
const year = today.getFullYear();



document.getElementById("commonFooter").textContent = year;
document.querySelector("#lastModification").textContent = "Last Modification: " + document.lastModified;


const hamButton = document.querySelector("#hamButton");

hamButton.addEventListener("click", () => {
    const nav = document.querySelector("nav");
    nav.classList.toggle("open")
    hamButton.classList.toggle("close")
});