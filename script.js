const selectField = document.getElementById("selectField");
const selectText = document.getElementById("selectText");

const options = document.querySelectorAll("li");
const list = document.querySelector("ul");
const arrowIcon = document.getElementById("arrowIcon");

selectField.onclick = () => {
  list.classList.toggle("hide");
  arrowIcon.classList.toggle("rotate");
};

for (let option of options) {
  option.onclick = function () {
    console.dir(option.textContent);
    selectText.innerHTML = option.textContent;
    list.classList.toggle("hide");
    arrowIcon.classList.toggle("rotate");
  };
}
