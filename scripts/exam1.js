// 1. 데이터: id는 저장 기록과 문제를 연결하는 고유한 이름이다.
const words = [
  {
    id: "cafe-order", word: "order", meaning: "동사 · 주문하다",
    example: "I'd like to order a coffee.", question: "I'd like to ___ a coffee.",
    choices: ["open", "order", "visit"], answer: "order"
  },
  {
    id: "cafe-menu", word: "menu", meaning: "명사 · 메뉴판",
    example: "Could I see the menu?", question: "‘메뉴판을 볼 수 있을까요?’에서 메뉴판에 해당하는 단어는?",
    choices: ["receipt", "milk", "menu"], answer: "menu"
  },
  {
    id: "cafe-receipt", word: "receipt", meaning: "명사 · 영수증",
    example: "Could I have a receipt?", question: "결제 후 ‘영수증’을 요청할 때 쓸 단어는?",
    choices: ["receipt", "table", "sugar"], answer: "receipt"
  }
];
const dialogue = {
  id: "cafe-to-go", question: "직원이 “For here or to go?”라고 물었어. 포장을 원하면?",
  choices: ["For here, please.", "To go, please.", "Just looking."], answer: "To go, please."
};
const lessons = [...words, dialogue]; // 단어 3개와 대화 1개를 한 배열로 모은다.
const storageKey = "easyEnglishSteps.studied.v1";
const progress = document.querySelector("#progress");
let studiedIds = loadStudiedIds();
let wordIndex = 0;
let questions = [];
let questionIndex = 0;
let score = 0;

// 2. BOM 앱의 getChapterList()와 같은 역할이다.
function loadStudiedIds() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey)) || [];
    if (Array.isArray(saved)) {
      return lessons.filter(item => saved.includes(item.id)).map(item => item.id);
    }
  } catch {
    // 저장이 제한되거나 데이터가 손상되면 빈 목록에서 시작한다.
  }
  return [];
}

function saveLesson(id) {
  if (studiedIds.includes(id)) return;
  studiedIds.push(id);
  updateProgress();
  try {
    localStorage.setItem(storageKey, JSON.stringify(studiedIds));
  } catch {
    progress.textContent += " · 이 브라우저에서는 현재 창에서만 기록돼.";
  }
}

function showSaveState(button, id) {
  button.disabled = studiedIds.includes(id);
  button.textContent = button.disabled ? "✓ 공부 완료" : "공부했어요";
}

function updateProgress() {
  progress.textContent = `학습 기록 · ${studiedIds.length} / ${lessons.length}`;
  showSaveState(document.querySelector("#save-word"), words[wordIndex].id);
  showSaveState(document.querySelector("#save-dialogue"), dialogue.id);
}

// 3. 버튼을 누를 때마다 같은 HTML 자리에 다른 객체의 내용을 채운다.
function displayWord() {
  const current = words[wordIndex];
  document.querySelector("#position").textContent = `At a café · ${wordIndex + 1} / ${words.length}`;
  document.querySelector("#word").textContent = current.word;
  document.querySelector("#meaning").textContent = current.meaning;
  document.querySelector("#example").textContent = current.example;
  showSaveState(document.querySelector("#save-word"), current.id);
}

document.querySelector("#next-word").addEventListener("click", () => {
  wordIndex = (wordIndex + 1) % words.length; // 마지막 다음은 다시 첫 단어
  displayWord();
});
document.querySelector("#save-word").addEventListener("click", () => {
  saveLesson(words[wordIndex].id);
});
document.querySelector("#save-dialogue").addEventListener("click", () => {
  saveLesson(dialogue.id);
});
const translate = document.querySelector("#translate");
translate.addEventListener("click", () => {
  // 햄버거 메뉴처럼 open이 붙으면 CSS의 .translation.open이 적용된다.
  const isOpen = document.querySelector("#translation").classList.toggle("open");
  translate.setAttribute("aria-expanded", String(isOpen));
  translate.textContent = isOpen ? "해석 숨기기" : "해석 보기";
});

// 4. names.filter(ddd)와 같은 구조다. filter가 각 객체를 item에 전달한다.
function isStudied(item) {
  return studiedIds.includes(item.id);
}
const form = document.querySelector("#quiz-form");
const statusText = document.querySelector("#quiz-status");
const feedback = document.querySelector("#feedback");
const advance = document.querySelector("#advance");

function startTest() {
  questions = lessons.filter(isStudied);
  questionIndex = 0;
  score = 0;
  form.hidden = questions.length === 0;
  document.querySelector("#start-link").hidden = questions.length > 0;
  advance.hidden = true;
  feedback.textContent = "";
  if (questions.length === 0) {
    statusText.textContent = "단어나 회화에서 ‘공부했어요’를 누르면 여기에 문제가 생겨.";
    return;
  }
  displayQuestion();
}

function displayQuestion() {
  const current = questions[questionIndex];
  statusText.textContent = `문제 ${questionIndex + 1} / ${questions.length}`;
  document.querySelector("#question").textContent = current.question;
  const choices = document.querySelector("#choices");
  choices.replaceChildren(); // 이전 문제의 보기를 비운다.
  current.choices.forEach(choice => {
    const label = document.createElement("label");
    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "answer"; // 같은 name이므로 보기 한 개만 선택된다.
    radio.value = choice;
    radio.required = true;
    label.append(radio, " " + choice);
    choices.append(label);
  });
  form.querySelector("fieldset").disabled = false;
  document.querySelector("#check").disabled = false;
  advance.hidden = true;
  feedback.textContent = "";
}

form.addEventListener("submit", event => {
  event.preventDefault(); // 페이지를 새로 열지 않고 이 자리에서 채점한다.
  const selected = form.querySelector("input:checked");
  const correct = questions[questionIndex].answer;
  if (selected.value === correct) {
    score += 1;
    feedback.textContent = "정답이야!";
  } else {
    feedback.textContent = `정답은 “${correct}”야.`;
  }
  form.querySelector("fieldset").disabled = true;
  document.querySelector("#check").disabled = true;
  advance.textContent = questionIndex + 1 === questions.length ? "결과 보기" : "다음 문제";
  advance.hidden = false;
});

advance.addEventListener("click", () => {
  if (questionIndex === questions.length) {
    startTest();
    return;
  }
  questionIndex += 1;
  if (questionIndex < questions.length) {
    displayQuestion();
    return;
  }
  form.hidden = true;
  feedback.textContent = "";
  statusText.textContent = `복습 완료! ${questions.length}문제 중 ${score}문제 정답`;
  advance.textContent = "다시 풀기";
});

// 5. HTML 한 개로 메뉴 네 개를 구현한다. 주소 끝의 #test 등이 화면 이름이다.
function showPage() {
  const sections = document.querySelectorAll("main > section");
  const requested = location.hash.slice(1);
  const page = Array.from(sections).some(section => section.id === requested) ? requested : "home";
  sections.forEach(section => {
    section.hidden = section.id !== page;
  });
  document.querySelectorAll("nav a").forEach(link => {
    if (link.hash === "#" + page) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
  if (page === "test") startTest();
}
window.addEventListener("hashchange", showPage);
displayWord();
updateProgress();
showPage();
