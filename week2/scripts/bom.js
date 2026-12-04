const input = document.querySelector('#favchap')
const button = document.querySelector('button')
const list = document.querySelector('#list')


// 버튼에 클릭시 이벤트만들기
button.addEventListener('click', function() {
    // const trim이 이벤트리스너 안에 있어야 작동이됨. 밖에있으면 그전에 실행되어 안됨.
    const trim = input.value.trim();
    if (trim !== "") {

        // li를 만들고 그 li에 text를 넣고 그 li를 list(ul)에 넣는다.
        const li = document.createElement("li")
        li.textContent = trim;
        list.append(li)

        // deleteButton을 만들고 그 버튼에 text X를 넣고 li에 X를 추가, 그 li를 list(ul)에 넣는다.
        const deleteButton = document.createElement('button')
        deleteButton.textContent = "❌"
        li.append(deleteButton);
        list.append(li);

        // 만든 삭제버튼에 클릭시 이벤트 만들기
        deleteButton.addEventListener('click', function() {
            list.removeChild(li);
            input.focus();

        })


    }
});



