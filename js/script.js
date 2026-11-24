document.getElementById("theme-toggle").addEventListener("click", () => {
    const html = document.documentElement;
    const aktuellesTheme = html.getAttribute("data-theme");

    html.setAttribute(
        "data-theme",
        aktuellesTheme === "dark" ? "light" : "dark"
    );
});