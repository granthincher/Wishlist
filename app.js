function showSection(idToShow) {
    // Get all the sections
    const sections = document.querySelectorAll("section");
      
    // Loop through them
    sections.forEach(section => {
        // Hide every section by default
        section.style.display = "none";
    });
      
    // Show the one that matches the clicked button
    const target = document.getElementById(idToShow);
    if (target) {
        target.style.display = "block";
    }
}

// Show default section when page loads
window.onload = function() {
    showSection('Top'); 
};
