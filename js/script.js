const themeLink = document.querySelector("#theme-toggle");

themeLink.addEventListener("click", () => {
    const html = document.documentElement;
    html.dataset.theme = html.dataset.theme === "dark" ? "light" : "dark";
});