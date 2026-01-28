let paragraphRange = document.getElementById("paragraphRange");
let paragraphValue = document.getElementById("paragraphValue");
let wordsRange = document.getElementById("wordsRange");
let wordsValue = document.getElementById("wordsValue"); // Добавил эту переменную
let generateBtn = document.getElementById("generateBtn");
let output = document.getElementById("output");

let loremText =
  "lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua".split(
    " ",
  );

// Обновление цифр при движении ползунков
paragraphRange.oninput = () =>
  (paragraphValue.innerText = paragraphRange.value);
wordsRange.oninput = () => (wordsValue.innerText = wordsRange.value);

function generateText() {
  let pCount = parseInt(paragraphRange.value);
  let wCount = parseInt(wordsRange.value);
  let tag = document.getElementById("tagSelect").value;
  let includeHtml = document.getElementById("includeHtml").value === "yes";

  let result = "";

  for (let i = 0; i < pCount; i++) {
    // Исправил цикл
    let pText = [];
    for (let j = 0; j < wCount; j++) {
      let randomIndex = Math.floor(Math.random() * loremText.length);
      pText.push(loremText[randomIndex]);
    }

    let finalSentence = pText.join(" "); // Добавил пробел

    if (includeHtml) {
      // Используем спецсимволы, чтобы теги отображались как текст
      result += `&lt;${tag}&gt;${finalSentence}&lt;/${tag}&gt;<br><br>`;
    } else {
      result += finalSentence + "<br><br>";
    }
  }
  output.innerHTML = result;
}

generateBtn.addEventListener("click", generateText);
