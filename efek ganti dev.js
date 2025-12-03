document.addEventListener("DOMContentLoaded", function() {
    const textElement = document.getElementById("changing-text");
    const texts = ["Website Development", "App Development", "Game Development"];
    let index = 0;
  
    function changeText() {
      textElement.textContent = "";  // Clear previous text
      const currentText = texts[index];  // Get current text from the array
      let charIndex = 0;
  
      function type() {
        if (charIndex < currentText.length) {
          textElement.textContent += currentText.charAt(charIndex);
          charIndex++;
          setTimeout(type, 70);  // Simulate typing effect with delay
        } else {
          setTimeout(() => {
            index = (index + 1) % texts.length;  // Cycle through the text array
            changeText();  // Change to the next text
          }, 100);  // Wait 1 second before changing the text
        }
      }
      type();
    }
  
    changeText();  // Start the text changing effect when the page is loaded
  });
  