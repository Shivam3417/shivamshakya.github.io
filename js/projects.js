document.addEventListener("DOMContentLoaded", function () {

  /* ================= GLOBAL VARIABLES ================= */
  let images = [];
  let current = 0;
  let liveLink = "";

  /* ================= OPEN PROJECT MODAL ================= */
  window.openModal = function(card){

    document.getElementById("modalTitle").innerText = card.dataset.title;
    document.getElementById("modalDescription").innerText = card.dataset.description;
    document.getElementById("modalCost").innerText = card.dataset.cost;
    document.getElementById("modalTimeline").innerText = card.dataset.timeline;

    images = card.dataset.images.split(",");
    current = 0;
    document.getElementById("slideImage").src = images[current];

    liveLink = card.dataset.live;

    const liveBtn = document.getElementById("livePreviewBtn");

    if(liveLink && liveLink.trim() !== ""){
      liveBtn.style.display = "inline-block";
      liveBtn.onclick = openPreviewForm;
    } else {
      liveBtn.style.display = "none";
    }

    document.getElementById("projectModal").style.display = "flex";
  };

  /* ================= CLOSE MODAL ================= */
  window.closeModal = function(){
    document.getElementById("projectModal").style.display = "none";
  };

  /* ================= SLIDER ================= */
  window.nextSlide = function(){
    current = (current + 1) % images.length;
    document.getElementById("slideImage").src = images[current];
  };

  window.prevSlide = function(){
    current = (current - 1 + images.length) % images.length;
    document.getElementById("slideImage").src = images[current];
  };

  /* ================= PREVIEW FORM ================= */
  window.openPreviewForm = function(){
    document.getElementById("previewFormModal").style.display = "flex";
  };

  window.closePreviewForm = function(){
    document.getElementById("previewFormModal").style.display = "none";
  };

  /* ================= START PREVIEW ================= */
  const startBtn = document.getElementById("startPreviewBtn");

  if(startBtn){
    startBtn.addEventListener("click", function(){

      const name = document.getElementById("clientName").value.trim();
      const title = document.getElementById("clientTitle").value.trim();
      const company = document.getElementById("clientCompany").value.trim();
      const email = document.getElementById("clientEmail").value.trim();

      if(!name || !email){
        alert("Please fill required details.");
        return;
      }

      sessionStorage.setItem("previewName", name);
      sessionStorage.setItem("previewTitle", title);
      sessionStorage.setItem("previewCompany", company);
      sessionStorage.setItem("previewEmail", email);

      if(liveLink){
        window.open(liveLink, "_blank");
      }

      closePreviewForm();

      document.getElementById("clientName").value = "";
      document.getElementById("clientTitle").value = "";
      document.getElementById("clientCompany").value = "";
      document.getElementById("clientEmail").value = "";
    });
  }

});