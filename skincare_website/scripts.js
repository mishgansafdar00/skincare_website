document.addEventListener("DOMContentLoaded", function () {
    // Initialize cart from localStorage
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    // Add to cart functionality for product page
    const addToCartButtons = document.querySelectorAll(".add-to-cart");
    addToCartButtons.forEach(button => {
        button.addEventListener("click", function() {
            const productCard = this.closest(".product-card");
            const product = {
                name: productCard.querySelector("h3").textContent,
                price: parseFloat(productCard.querySelector(".price").textContent.replace("$", "")),
                image: productCard.querySelector("img").src
            };
            
            // Add to cart
            const existingProduct = cart.find(item => item.name === product.name);
            if (existingProduct) {
                existingProduct.quantity += 1;
            } else {
                cart.push({ ...product, quantity: 1 });
            }
            
            // Save to localStorage
            localStorage.setItem("cart", JSON.stringify(cart));
            
            // Show success message
            alert(`${product.name} has been added to your cart!`);
        });
    });

    // Cart functionality for billing page
    if (document.getElementById("cart-table")) {
        const cartTable = document.getElementById("cart-table").querySelector("tbody");
        const totalAmount = document.getElementById("total-amount");

        function updateCart() {
            // Clear current cart display
            cartTable.innerHTML = "";
            
            // Calculate total
            let total = 0;

            // Display cart items
            cart.forEach((item, index) => {
                const row = document.createElement("tr");
                
                // Product name
                const nameCell = document.createElement("td");
                nameCell.textContent = item.name;
                
                // Price
                const priceCell = document.createElement("td");
                priceCell.textContent = `$${item.price}`;
                
                // Quantity
                const quantityCell = document.createElement("td");
                const quantityInput = document.createElement("input");
                quantityInput.type = "number";
                quantityInput.value = item.quantity;
                quantityInput.min = "1";
                quantityInput.addEventListener("change", function() {
                    updateQuantity(index, this.value);
                });
                quantityCell.appendChild(quantityInput);
                
                // Remove button
                const removeCell = document.createElement("td");
                const removeButton = document.createElement("button");
                removeButton.textContent = "Remove";
                removeButton.className = "remove-item";
                removeButton.onclick = () => removeItem(index);
                removeCell.appendChild(removeButton);
                
                // Add cells to row
                row.appendChild(nameCell);
                row.appendChild(priceCell);
                row.appendChild(quantityCell);
                row.appendChild(removeCell);
                
                // Add row to table
                cartTable.appendChild(row);
                
                // Update total
                total += item.price * item.quantity;
            });

            // Update total display
            totalAmount.textContent = total.toFixed(2);
            
            // Save updated cart
            localStorage.setItem("cart", JSON.stringify(cart));
        }

        function updateQuantity(index, newQuantity) {
            cart[index].quantity = parseInt(newQuantity);
            updateCart();
        }

        function removeItem(index) {
            cart.splice(index, 1);
            updateCart();
        }

        // Initialize cart display
        updateCart();

        // Form validation
        function validateField(field) {
            const errorMessage = document.createElement("div");
            errorMessage.className = "error-message";
            errorMessage.textContent = `Please enter your ${field.name}`;
            
            // Remove any existing error message
            const existingError = field.parentElement.querySelector(".error-message");
            if (existingError) {
                existingError.remove();
            }
            
            if (!field.value.trim()) {
                field.classList.add("error");
                field.parentElement.appendChild(errorMessage);
                errorMessage.classList.add("show");
                return false;
            } else {
                field.classList.remove("error");
                return true;
            }
        }

        // Handle Buy Now button
        const buyNowButton = document.getElementById("buy-now");
        if (buyNowButton) {
            buyNowButton.addEventListener("click", function() {
                const name = document.getElementById("username");
                const phone = document.getElementById("phone");
                const address = document.getElementById("address");
                
                // Validate all fields
                const isNameValid = validateField(name);
                const isPhoneValid = validateField(phone);
                const isAddressValid = validateField(address);

                if (!isNameValid || !isPhoneValid || !isAddressValid) {
                    return;
                }

                if (cart.length === 0) {
                    alert("Your cart is empty!");
                    return;
                }

                // Process order
                alert(`Order placed successfully!\nTotal Amount: $${totalAmount.textContent}\nThank you for shopping with us!`);
                
                // Clear cart
                cart = [];
                localStorage.removeItem("cart");
                updateCart();
                
                // Clear form and remove error states
                name.value = "";
                phone.value = "";
                address.value = "";
                [name, phone, address].forEach(field => {
                    field.classList.remove("error");
                    const errorMessage = field.parentElement.querySelector(".error-message");
                    if (errorMessage) {
                        errorMessage.remove();
                    }
                });
            });
        }
    }
});
