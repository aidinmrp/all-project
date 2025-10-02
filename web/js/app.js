const navBtn = document.getElementById("nav-toggle");
const links = document.getElementById("nav-links");

navBtn.addEventListener("click", () => {
  links.classList.toggle("show-links");
});

const scrollLinks = document.querySelectorAll(".scroll-link");
scrollLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    links.classList.remove("show-links");

    const id = e.target.getAttribute("href").slice(1);
    const element = document.getElementById(id);

    let position = element.offsetTop - 62;

    window.scrollTo({
      left: 0,
      top: position,
      behavior: "smooth",
    });
  });
});

document.addEventListener("DOMContentLoaded", function () {
  const searchIcon = document.querySelector(".search-box .icon");
  const searchInput = document.querySelector(".search-box input");
  let isOpen = false;

  searchIcon.addEventListener("click", function () {
    if (isOpen) {
      searchInput.style.width = "0";
      searchInput.style.padding = "0";
      searchInput.style.opacity = "0";
      searchIcon.classList.remove("active");
      isOpen = false;
    } else {
      searchInput.style.width = "100px";
      searchInput.style.padding = "5px 10px";
      searchInput.style.opacity = "1";
      searchInput.focus();
      searchIcon.classList.add("active");
      isOpen = true;
    }
  });

  searchInput.addEventListener("blur", function () {
    if (searchInput.value === "") {
      searchInput.style.width = "0";
      searchInput.style.padding = "0";
      searchInput.style.opacity = "0";
      searchIcon.classList.remove("active");
      isOpen = false;
    }
  });
});
