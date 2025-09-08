document.addEventListener("DOMContentLoaded", () => {
  const target = document.getElementById("target-qr");
  const generateBtn = document.getElementById("gnrt_button");
  const inputData = document.getElementById("input-data");

  generateBtn.addEventListener("click", generateQR);

  function generateQR() {
    const data = inputData.value.trim();
    if (data) {
      target.src = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(data)}`;
    } else {
      alert("Please enter text or URL");
    }
  }
});
