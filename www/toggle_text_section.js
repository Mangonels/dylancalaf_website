document.getElementById("toggle-bio-button").addEventListener("click", function() {
  var textToToggle = document.getElementById("toggleable-bio");
  
  if (textToToggle.style.display !== "block") 
  {
    textToToggle.style.display = "block";
  } 
  else 
  {
    textToToggle.style.display = "none";
  }
});