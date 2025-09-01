document.getElementById("bookingForm")
.addEventListener("submit", function(e){
    e.preventDefault();

    document.getElementById("confirmation").textContent = "Your trip has been booked successfully!";
});