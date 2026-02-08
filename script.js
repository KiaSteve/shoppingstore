function searchProduct() {
    let input = document.getElementById("search").value.toLowerCase();
    let cards = document.querySelectorAll("#productList .card");

    cards.forEach(card => {
        if (card.innerText.toLowerCase().includes(input)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}

function validateForm() {
    let name = document.getElementById("name").value;

    if (name.length < 3) {
        alert("Name must be at least 3 characters.");
        return false;
    }

    document.cookie = "username=" + name + "; max-age=86400; path=/";
    alert("Registration successful!");
    return true;
}
