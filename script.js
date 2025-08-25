let cartCount = 0;

const cartCountElement = document.getElementById("cart-count");
const addToCartButtons = document.querySelectorAll(".add-to-cart");
const cartMessage = document.getElementById("cart-message");

addToCartButtons.forEach(button => {
    button.addEventListener("click", () =>{
        cartCount++;
        cartCountElement.textContent = cartCount;

        cartMessage.style.display = "block";

        setTimeout(() => {
            cartMessage.style.display = "none";
        }, 2000);
    });
});
































































// const addToCartButtons = document.querySelectorAll('.add-to-cart');

// addToCartButtons.forEach(button => {
//     button.addEventListener('click', () => {
//         const productName = button.previousElementSibling.previousElementSibling.textContent;
//         alert(`${productName} added to cart!`);
//     });
// });