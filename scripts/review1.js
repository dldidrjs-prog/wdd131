const savedCount = localStorage.getItem("reCount");
const nextCount = Number(savedCount) + 1;

// const savedCount = localStorage.getItem("reCount");
// 여기서 getItem("reCount")이부분. recount를 다른 글자로 바꾸면,
// 그 글자끼리는 서로 연결되어있다. 
// 즉, getItem과 setItem에서 같은 키를 사용해야 
// 같은 데이터를 가져오고 저장할 수 있다.
// 또한, review.js에서 reviewCount를 사용, review1.js에서도
// 똑같이 reviewCount를 사용한다면, 서로 연동된다.


localStorage.setItem("reCount", nextCount);
console.log(nextCount);

document.querySelector("#totalcount").textContent = nextCount;

