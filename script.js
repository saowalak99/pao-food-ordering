
// สร้างตะกร้าสินค้า
let cart = [];

// เลือกปุ่มเพิ่มอาหารทั้งหมด
const addButtons = document.querySelectorAll(".add-to-cart");

// เลือกพื้นที่แสดงสินค้า
const cartItems = document.getElementById("cart-items");

// เลือกตำแหน่งราคารวม
const totalElement = document.getElementById("total");

// เลือกปุ่มยืนยันการสั่งซื้อ
const checkoutButton = document.getElementById("checkout");

// เพิ่มอาหารลงตะกร้า
addButtons.forEach(button => {

    button.addEventListener("click", function() {

        const id = button.dataset.id;
        const name = button.dataset.name;
        const price = Number(button.dataset.price);

        // ตรวจสอบว่าอาหารมีอยู่แล้วหรือไม่
        const existingItem = cart.find(item => item.id === id);

        if (existingItem) {

            existingItem.quantity++;

        } else {

            cart.push({
                id: id,
                name: name,
                price: price,
                quantity: 1
            });

        }

        renderCart();

    });

});

// แสดงรายการสินค้าในตะกร้า
function renderCart() {

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.innerHTML = "<p>ยังไม่มีสินค้าในตะกร้า</p>";

    }

    let total = 0;

    cart.forEach(item => {

        const subtotal = item.price * item.quantity;

        total += subtotal;

        const row = document.createElement("div");

        row.className = "cart-row";

        const name = document.createElement("span");

        name.textContent = item.name + " x " + item.quantity;

        const price = document.createElement("span");

        price.textContent = subtotal + " บาท";

        // ปุ่มลดจำนวน
        const decreaseButton = document.createElement("button");

        decreaseButton.textContent = "-";

        decreaseButton.addEventListener("click", function() {

            changeQuantity(item.id, -1);

        });

        // ปุ่มเพิ่มจำนวน
        const increaseButton = document.createElement("button");

        increaseButton.textContent = "+";

        increaseButton.addEventListener("click", function() {

            changeQuantity(item.id, 1);

        });

        // ปุ่มลบสินค้า
        const removeButton = document.createElement("button");

        removeButton.textContent = "ลบ";

        removeButton.addEventListener("click", function() {

            removeItem(item.id);

        });

        row.append(
            name,
            price,
            decreaseButton,
            increaseButton,
            removeButton
        );

        cartItems.appendChild(row);

    });

    // แสดงราคารวม
    totalElement.textContent = total;

}

// เพิ่มหรือลดจำนวนอาหาร
function changeQuantity(id, amount) {

    const item = cart.find(item => item.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {

        removeItem(id);

    } else {

        renderCart();

    }

}

// ลบอาหารออกจากตะกร้า
function removeItem(id) {

    cart = cart.filter(item => item.id !== id);

    renderCart();

}

// ยืนยันการสั่งซื้อ
checkoutButton.addEventListener("click", function() {

    if (cart.length === 0) {

        alert("กรุณาเลือกอาหารก่อนสั่งซื้อ");

        return;

    }

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    alert(
        "สั่งซื้อสำเร็จ!\n" +
        "ยอดชำระทั้งหมด " + total + " บาท\n" +
        "ขอบคุณที่ใช้บริการ PAO FOOD"
    );

    cart = [];

    renderCart();

});

// แสดงตะกร้าเริ่มต้น
renderCart();
