//Define links for each navbar page
const links = [
    {href: "index.html", label: "Home"},
    {href: "objective.html", label: "Objective"},
    {href: "sponsors.html", label: "Sponsors"},
    {href: "team.html", label: "Team"},
    {href: "contact.html", label: "Contact"}
];

const navBar = document.getElementById("navBar"); //Navbar element


//Loop over links to attach the corresponding button to the page
for (const link of links) {
    const href = link.href
    const label = link.href

    const navButton = document.createElement('navButton'); //Creates element for the  navbar button
    navButton.href = href;
    navButton.textContent = label;
    navButton.className = "navBarButton"

    //Compares target path to current path, and if equal then sets aria-current="page" for screen readers
    if (new URL(href, location.href).pathname === location.pathname) { 
        navButton.setAttribute('aria-current', 'page');
    }

    navBar.append(navButton)
}