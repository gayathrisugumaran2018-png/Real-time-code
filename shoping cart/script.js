var total = 0

function addToCart(product, price)
{

var cart = document.getElementById("cart")

var li = document.createElement("li")

li.textContent = product + " - ₹" + price

cart.appendChild(li)

total = total + price

document.getElementById("total").textContent = total

}