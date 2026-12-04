const today = new Date();
const year = today.getFullYear();

document.getElementById("currentyear").textContent = year;
document.getElementById("lastModified").textContent = "Last Modification: " + document.lastModified;

const hammenu = document.querySelector("#menu");
const nav = document.querySelector(".nav-flex");

hammenu.addEventListener("click", () => {
    hammenu.classList.toggle("open");
    nav.classList.toggle("open");
});


const airportWords = [
    {word: "boarding pass", meaning: "탑승권"},
    {word: "gate", meaning: "탑승구"},
    {word: "flight", meaning: "항공편"},
    {word: "bag", meaning: "가방, 짐"},
    {word: "check a bag", meaning: "짐을 부치다"},
    {word: "baggage claim", meaning: "수하물 찾는곳"}
]
const directionWords = [
    {word: "subway station", meaning: "지하철역"},
    {word: "go straight", meaning: "직진하다"},
    {word: "turn left", meaning: "왼쪽으로 돌다"},
    {word: "turn right", meaning: "오른쪽으로 돌다"},
    {word: "traffic light", meaning: "신호등"},
    {word: "next to", meaning: "옆에"}
]
const restaurantWords = [
    {word: "menu", meaning: "메뉴"},
    {word: "order", meaning: "주문"},
    {word: "water", meaning: "물"},
    {word: "for here", meaning: "이곳에서 먹기"},
    {word: "to go", meaning: "포장하기"},
    {word: "check", meaning: "계산하기"}
]
const conversationWords = [
    {word: "be from", meaning: "~ 출신이다"},
    {word: "visit", meaning: "방문하다"},
    {word: "first time", meaning: "처음이다"},
    {word: "again", meaning: "다시"},
    {word: "more slowly", meaning: "더 천천히"},
    {word: "I didn’t catch that.", meaning: "그것을 이해하지 못했어요."}
]

const airportConversation = [
    {word: "Are you checking a bag?", meaning: "부치실 짐이 있나요?"},
    {word: "Yes, just one.", meaning: "네, 하나요."},
    {word: "Here’s your boarding pass. Your flight leaves from gate 12.", meaning: "여기 탑승권입니다. 탑승구는 12번이에요."},
    {word: "Thank you. Where is gate 12?", meaning: "감사합니다. 12번 탑승구는 어디에 있나요?"},
    {word: "Excuse me. Where is baggage claim?", meaning: "실례합니다. 수하물 찾는 곳이 어디예요?"},
    {word: "Downstairs, on your left.", meaning: "아래층으로 내려가시면 왼쪽에 있어요."},
    {word: "Thank you!", meaning: "감사합니다!"}
]
const directionConversation = [
    {word: "Excuse me. How do I get to the subway station?", meaning: "실례합니다. 지하철역에 어떻게 가나요?"},
    {word: "go straight", meaning: "직진하다"},
    {word: "Go straight and turn left at the traffic light.", meaning: "쭉 가다가 신호등에서 왼쪽으로 도세요"},
    {word: "Turn left at the light?", meaning: "신호등에서 왼쪽이요"},
    {word: "traffic light", meaning: "신호등"},
    {word: "That’s right.", meaning: "맞아요."},
    {word: "Excuse me. Where’s the museum?", meaning: "실례합니다. 박물관은 어디예요?"},
    {word: "Turn right here. It’s next to the bank.", meaning: "여기서 오른쪽으로 도세요. 은행 바로 옆에 있어요."},
    {word: "Is it far?", meaning: "거리가 먼가요?"},
    {word: "No, it’s about a five-minute walk.", meaning: "아니요, 걸어서 5분 정도예요."}
]
const restaurantConversation = [
    {word: "What can I get you?", meaning: "무엇을 드릴까요?"},
    {word: "I’d like a chicken sandwich, please.", meaning: "치킨 샌드위치 하나 주세요."},
    {word: "For here or to go?", meaning: "드시고 가세요, 아니면 포장이세요?"},
    {word: "for here", meaning: "포장해 주세요."},
    {word: "Could I have some water, please?", meaning: "물 좀 주시겠어요?"},
    {word: "Of course. Anything else?", meaning: "물론이죠. 더 필요한 게 있으세요?"},
    {word: "Yes. Could I have the check, please?", meaning: "네. 계산서도 주시겠어요?"},
    {word: "Sure. I’ll bring it right over.", meaning: "네. 바로 가져다드릴게요."}
]
const dailyConversation = [
    {word: "Where are you from?", meaning: "어디서 오셨어요?"},
    {word: "I’m from Korea. I’m visiting New York.", meaning: "한국에서 왔어요. 뉴욕을 여행 중이에요."},
    {word: "Is this your first time here?", meaning: "이곳이 처음이세요?"},
    {word: "Yes, it is.", meaning: "네, 처음이에요."},
    {word: "How’s your trip going?", meaning: "여행은 어때요?"},
    {word: "Sorry, I didn’t catch that. Could you say that again more slowly?", meaning: "죄송해요, 잘 못 들었어요. 조금 더 천천히 다시 말씀해 주시겠어요?"},
    {word: "Sure. Are you having a good trip?", meaning: "그럼요. 즐겁게 여행하고 계세요?"},
    {word: "Yes, I am. Thank you!", meaning: "네, 즐거워요. 고마워요!"}
]


function getWord(selected, words) {
    if(selected === null) return;

    const choices = words.slice();
    for (let i = choices.length - 1; i > 0; i--) {
        const randomIndex = Math.floor(Math.random() * (i + 1));
        
        const temp = choices[i];
        choices[i] = choices[randomIndex];
        choices[randomIndex] = temp;
    }

    choices.forEach(function (word) {
        let option = document.createElement("option");
        option.value = word.word;
        option.textContent = word.word;
        selected.append(option);
    })
}


getWord(document.querySelector("#airport-voca"), airportWords);
getWord(document.querySelector("#direction-voca"), directionWords);
getWord(document.querySelector("#restaurant-voca"), restaurantWords);
getWord(document.querySelector("#daily-voca"), conversationWords);

getWord(document.querySelector("#airport-con"), airportConversation);
getWord(document.querySelector("#direction-con"), directionConversation);
getWord(document.querySelector("#restaurant-con"), restaurantConversation);
getWord(document.querySelector("#daily-con"), dailyConversation);


let wordIndex = 0;
function setKorWord(korWord, words) {
    if(korWord === null) return;
    const questions = words.slice();    

    for (let i = questions.length - 1; i > 0; i--) {
        const randomIndex = Math.floor(Math.random() * (i + 1));
        const temp = questions[i];
        questions[i] = questions[randomIndex];
        questions[randomIndex] = temp;
    }
    const correctWord = questions[wordIndex].word;
    korWord.textContent = questions[wordIndex].meaning;
    korWord.dataset.answer = correctWord;
    
}


setKorWord(document.querySelector(".airport-word-kor"), airportWords);
setKorWord(document.querySelector(".direction-word-kor"), directionWords);
setKorWord(document.querySelector(".restaurant-word-kor"), restaurantWords);
setKorWord(document.querySelector(".daily-word-kor"), conversationWords);

setKorWord(document.querySelector(".airport-con-kor"), airportConversation);
setKorWord(document.querySelector(".direction-con-kor"), directionConversation);
setKorWord(document.querySelector(".restaurant-con-kor"), restaurantConversation);
setKorWord(document.querySelector(".daily-con-kor"), dailyConversation);


const testForm = document.querySelector("form.form-grid");

if (testForm) {
    testForm.addEventListener("submit", () => {
        const questionRows = testForm.querySelectorAll(".vocaTest-flex");
        let score = 0;

        questionRows.forEach(function (row) {
            const question = row.querySelector("span");
            const select = row.querySelector("select");

            if (select.value === question.dataset.answer) {
                score += 1;
            }
        });
        const testHistory = JSON.parse(localStorage.getItem("testHistory")) || [];
        const result = {
            attempt: testHistory.length + 1,
            score: score,
            total: questionRows.length
        };
        testHistory.push(result);
        localStorage.setItem("testHistory", JSON.stringify(testHistory));

    })
}


const testResult = document.querySelector("#test-results");

if (testResult) {
    const history = JSON.parse(localStorage.getItem("testHistory")) || [];

    if (history.length > 0) {
        const latest = history[history.length - 1];
        testResult.textContent = " • " + `Attempt ${latest.attempt} — ${latest.score} out of ${latest.total} correct`;
    } else {
        testResult.textContent = "Submit your test first";
    }
}

