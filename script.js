const localTime = document.querySelector("#local-time");
const helloButton = document.querySelector("#hello-button");
const themeButton = document.querySelector("#theme-button");
const messageButton = document.querySelector("#message-button");
const addAppButton = document.querySelector("#add-app-button");
const addAppForm = document.querySelector("#add-app-form");
const appUrlInput = document.querySelector("#app-url");
const links = document.querySelector(".links");
const subtitle = document.querySelector(".subtitle");
const actionMessage = document.querySelector("#action-message");
const savedAppsKey = "primary-app-links";
const themes = ["theme-ocean", "theme-sunset", "theme-candy", "theme-forest"];
const messages = [
    "You bring the color—go make today amazing!",
    "Small steps can lead to big adventures.",
    "A little fun is always a good idea.",
    "Keep exploring and enjoy the moment!",
];
let themeIndex = -1;
let messageIndex = -1;

function createAppLink(url) {
    let parsedUrl;
    try {
        parsedUrl = new URL(url);
    } catch {
        return null;
    }

    if (parsedUrl.protocol !== "http:" && parsedUrl.protocol !== "https:") {
        return null;
    }

    const hostname = parsedUrl.hostname.replace(/^www\./, "");
    const link = document.createElement("a");
    link.className = "link-card custom-app";
    link.href = parsedUrl.href;
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    const icon = document.createElement("span");
    icon.className = "icon";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = "↗";

    const details = document.createElement("span");
    const name = document.createElement("strong");
    name.textContent = hostname;
    const address = document.createElement("small");
    address.textContent = parsedUrl.href;
    details.append(name, address);

    const arrow = document.createElement("span");
    arrow.className = "arrow";
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "↗";

    link.append(icon, details, arrow);
    return link;
}

function loadSavedApps() {
    try {
        const savedApps = JSON.parse(window.localStorage.getItem(savedAppsKey) || "[]");
        if (!Array.isArray(savedApps)) {
            throw new TypeError("Saved apps must be a list.");
        }

        savedApps.forEach(function (url) {
            if (typeof url !== "string") {
                return;
            }
            const link = createAppLink(url);
            if (link) {
                links.append(link);
            }
        });
    } catch {
        actionMessage.textContent = "Saved apps could not be loaded. You can still add apps for this session.";
    }
}

loadSavedApps();

function updateLocalTime() {
    const now = new Date();
    localTime.dateTime = now.toISOString();
    localTime.textContent = new Intl.DateTimeFormat(undefined, {
        hour: "numeric",
        minute: "2-digit",
        second: "2-digit",
    }).format(now);
}

updateLocalTime();
window.setInterval(updateLocalTime, 1000);

window.addEventListener("DOMContentLoaded", function () {
    window.alert("Welcome to Primary App! Have a colorful day!");
});

helloButton.addEventListener("click", function () {
    window.alert("Hello! Welcome to Primary App. Have a colorful day!");
});

themeButton.addEventListener("click", function () {
    document.body.classList.remove(...themes);
    themeIndex = (themeIndex + 1) % themes.length;
    document.body.classList.add(themes[themeIndex]);
    actionMessage.textContent = "Background color changed!";
});

messageButton.addEventListener("click", function () {
    messageIndex = (messageIndex + 1) % messages.length;
    subtitle.textContent = messages[messageIndex];
    actionMessage.textContent = "Here's a fresh message for you!";
});

addAppButton.addEventListener("click", function () {
    const isExpanded = addAppButton.getAttribute("aria-expanded") === "true";
    addAppButton.setAttribute("aria-expanded", String(!isExpanded));
    addAppForm.hidden = isExpanded;
    if (!isExpanded) {
        appUrlInput.focus();
    }
});

addAppForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const link = createAppLink(appUrlInput.value.trim());
    if (!link) {
        actionMessage.textContent = "Please enter a valid http or https URL.";
        return;
    }

    let saved = true;
    try {
        const existingApps = JSON.parse(window.localStorage.getItem(savedAppsKey) || "[]");
        if (!Array.isArray(existingApps)) {
            throw new TypeError("Saved apps must be a list.");
        }
        existingApps.push(link.href);
        window.localStorage.setItem(savedAppsKey, JSON.stringify(existingApps));
    } catch {
        saved = false;
    }

    links.append(link);
    addAppForm.reset();
    addAppForm.hidden = true;
    addAppButton.setAttribute("aria-expanded", "false");
    actionMessage.textContent = saved
        ? "App added!"
        : "App added for this session, but could not be saved in this browser.";
});