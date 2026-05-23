// Handles Order Form interactions safely on submission
function sendForm(event) {
    event.preventDefault();
    const statusBox = document.getElementById("statusMessage");
    
    statusBox.textContent = "Thank you! Your order has been placed successfully. We will contact you soon.";
    statusBox.classList.remove("d-none");
    
    document.getElementById("orderForm").reset();
}