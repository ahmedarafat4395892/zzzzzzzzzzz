      let p = document.getElementById("myText");
  let maxLength = 150; // أقصى عدد حروف

  if (p.textContent.length > maxLength) {
    p.textContent = p.textContent.substring(0, maxLength) + "...";
  }
      function openMenu() {
      document.getElementById("menu").style.width = "250px";
    }

    function closeMenu() {
      document.getElementById("menu").style.width = "0";
    }

