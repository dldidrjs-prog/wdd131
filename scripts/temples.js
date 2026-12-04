const today = new Date();
const year = today.getFullYear();

document.getElementById("currentyear").textContent = year;
document.getElementById("lastModified").textContent = "Last Modification: " + document.lastModified;

const hamButton = document.querySelector("#menu");
const nav = document.querySelector("nav");

hamButton.addEventListener("click", () => {
    nav.classList.toggle("open");
    hamButton.classList.toggle("open");

    // 이 오픈이 화면이 작을땐 nav를 가리고 ham버튼 보이게
    // 화면이 클떈 nav를 보이게 ham버튼 가린다.
    // temple css line 50, 77 동시작동.
    
});