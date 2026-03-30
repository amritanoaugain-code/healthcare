document.addEventListener("DOMContentLoaded", function(){

  let btn = document.getElementById("btn");
  let popup = document.getElementById("popup");
  let closeBtn = document.getElementById("closeBtn");

  // 🔹 Button click → popup open
  btn.addEventListener("click", function(){
    popup.style.display = "block";
  });

  // 🔹 Close button
  closeBtn.addEventListener("click", function(){
    popup.style.display = "none";
  });

  // 🔹 Form submit
  document.getElementById("appointmentForm").addEventListener("submit", function(e){
    e.preventDefault();

    let name = document.getElementById("name").value;
    let date = document.getElementById("date").value;
    let time = document.getElementById("time").value;

    alert("Appointment Booked ✅\nName: " + name + "\nDate: " + date + "\nTime: " + time);

    popup.style.display = "none";
  });

  // 🔹 Smooth Scroll
  let links = document.querySelectorAll("nav a");

  links.forEach(function(link){
    link.addEventListener("click", function(e){
      e.preventDefault();

      let targetId = this.getAttribute("href");
      let section = document.querySelector(targetId);

      if(section){
        section.scrollIntoView({
          behavior: "smooth"
        });
      }
    });
  });

  // 🔹 Hover Animation
  btn.addEventListener("mouseover", function(){
    btn.style.transform = "scale(1.1)";
  });

  btn.addEventListener("mouseout", function(){
    btn.style.transform = "scale(1)";
  });

});


















