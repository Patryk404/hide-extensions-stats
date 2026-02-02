function isHomePage() {
    // Robust check: allows "/app" or "/app/" (with trailing slash)
    const path = window.location.pathname;
    return path === "/app" || path === "/app/";
}

function hideExtensionStats() {
    // 1. Check if we are on the right page
    if (!isHomePage()) return;

    // 2. Select potential elements
    const allElements = document.querySelectorAll('div, span, p, li');

    allElements.forEach(element => {
        // 3. Find the element containing the text label
        if (
            element.textContent.includes("Assignment extensions used") &&
            element.children.length === 0
        ) {
            // 4. CRITICAL FIX: Hide the PARENT element.
            // The parent is the container that holds both the number (sibling) 
            // and the text label. Hiding it removes the number, the text, 
            // and the whitespace around them.
            if (element.parentElement) {
                element.parentElement.style.display = 'none';
            }
        }
    });
}

// Run immediately
hideExtensionStats();

// Run continuously for dynamic page updates
const observer = new MutationObserver(hideExtensionStats);
observer.observe(document.body, { childList: true, subtree: true });