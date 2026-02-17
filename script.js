const navItems = document.querySelectorAll(".nav-item");
const portfolioBtn = document.getElementById("portfolioBtn");
const subMenu = document.getElementById("subMenu");

navItems.forEach(item => {

  item.addEventListener("click", function () {

    navItems.forEach(nav => nav.classList.remove("active"));

    this.classList.add("active");

    if (this === portfolioBtn) {
      subMenu.style.display = "block";
    } else {
      subMenu.style.display = "none";
    }

  });

});
