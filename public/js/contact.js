const dropdownButton = document.getElementById("dropdownMenuButton");
const dropdownItems = document.querySelectorAll(".dropdown-item");

dropdownItems.forEach(item => {
  item.addEventListener("click", function (e) {
    e.preventDefault();
    dropdownButton.textContent = this.textContent;
  });
});
