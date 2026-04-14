const cart = JSON.parse(localStorage.getItem("cart")) || [];
const list = document.querySelector("#products");
const totalElement = document.querySelector("#total");
const clearCartBtn = document.getElementById("clearCartBtn");

function fillCartList() {
  list.innerHTML = "";

  cart.forEach(element => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${element.name}</td>
      <td>${element.amount}</td>
      <td>€${(element.price * element.amount).toLocaleString()}</td>
    `;

    list.appendChild(row);
  });
}

function calculateTotal() {
  let total = 0;

  cart.forEach(element => {
    total += element.price * element.amount;
  });

  totalElement.textContent = `Totaal: €${total.toLocaleString()}`;
}

if (clearCartBtn) {
  clearCartBtn.addEventListener("click", () => {
    localStorage.removeItem("cart");
    location.reload();
  });
}

fillCartList();
calculateTotal();