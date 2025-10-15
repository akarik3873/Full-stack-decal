// change from light to dark and vice versa
// can totally make cleaner
function changeMode() {
    const body = document.getElementById("body");
    body.classList.toggle("light")
    body.classList.toggle("dark")
    let icon = document.getElementById("sun");
    if (icon) {
        icon.remove();
        // Create a new ion-icon element
        const sunIcon = document.createElement("ion-icon");
        sunIcon.setAttribute("name", "moon-outline");
        sunIcon.id = "moon";

        // Add it to a container
        document.getElementById("mode").appendChild(sunIcon);
    } else {
        icon = document.getElementById("moon");
        icon.remove();
        // Create a new ion-icon element
        const sunIcon = document.createElement("ion-icon");
        sunIcon.setAttribute("name", "sunny-outline");
        sunIcon.id = "sun";

        // Add it to a container
        document.getElementById("mode").appendChild(sunIcon);
    }
}

