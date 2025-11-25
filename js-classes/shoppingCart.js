class Cart {
    constructor() {
        this.items = [];
        this.coupon = null;
    }

    addItem(name, price, qty) {
        this.items.push({ name, price, qty });
    }

    getTotal() {
        return this.items.reduce((sum, item) => sum + item.price * item.qty, 0);
    }

    applyCoupon(code) {
        const reg = /^(SAVE|DISC)(\d{2})$/;
        const match = code.match(reg);

        if (!match) {
            console.log("Invalid coupon");
            return;
        }

        const percent = parseInt(match[2]);
        const total = this.getTotal();
        const finalTotal = total - (total * percent / 100);

        console.log(`Coupon applied: ${percent}%`);
        console.log("Final Total:", finalTotal);
    }
}

const cart = new Cart();
cart.addItem("Shoes", 2000, 1);
cart.addItem("T-shirt", 500, 2);

console.log("Total:", cart.getTotal());

cart.applyCoupon("SAVE20");
