// Claude AI change: Add To Cart system (sob page e ei ekta file)
(function () {
    const KEY = "fashionhub-cart";
    let cart = [];
    try { cart = JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) {}

    let bag = document.querySelector(".fa-bag-shopping")?.closest("button");
    if (!bag) {   // je page e navbar nai, shekhane vasha cart button
        bag = document.createElement("button");
        bag.className = "icon-btn";
        bag.style.cssText = "position:fixed;top:18px;right:18px;z-index:20;width:52px;height:52px;font-size:1.3rem";
        bag.innerHTML = '🛍<span class="cart-count"></span>';
        document.body.appendChild(bag);
    }
    const count = bag.querySelector(".cart-count");

    const panel = document.createElement("div");
    panel.style.cssText = "display:none;position:fixed;top:100px;right:16px;width:min(340px,92vw);max-height:70vh;overflow:auto;z-index:30;background:#fffaf4;border:1px solid #e4d7ca;border-radius:20px;box-shadow:0 12px 35px rgba(60,25,25,.25);padding:20px";
    document.body.appendChild(panel);

    function el(tag, text, css) {
        const e = document.createElement(tag);
        e.textContent = text;
        if (css) e.style.cssText = css;
        return e;
    }

    function draw() {
        try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) {}
        count.textContent = cart.reduce((n, i) => n + i.qty, 0);
        panel.replaceChildren(el("h3", "Tomar Cart", "margin-bottom:12px"));
        if (!cart.length) panel.append(el("p", "Cart khali"));
        cart.forEach((item, index) => {
            const row = el("div", "", "display:flex;justify-content:space-between;gap:10px;margin-bottom:10px;font-size:.85rem");
            const remove = el("button", "✕", "background:none;color:#641f27");
            remove.onclick = event => { event.stopPropagation(); cart.splice(index, 1); draw(); };
            row.append(el("span", item.name + " × " + item.qty, "flex:1"), el("strong", "৳ " + (item.price * item.qty).toLocaleString("en-US")), remove);
            panel.append(row);
        });
        const total = cart.reduce((n, i) => n + i.price * i.qty, 0);
        panel.append(el("strong", "Total: ৳ " + total.toLocaleString("en-US"), "display:block;margin-top:12px;color:#641f27"));
    }

    document.querySelectorAll(".cart-btn").forEach(button => {
        button.addEventListener("click", () => {
            const card = button.closest(".product-card");
            const name = card.querySelector("h3").textContent.trim();
            const price = Number(card.querySelector("strong").textContent.replace(/[^0-9]/g, ""));
            const old = cart.find(i => i.name === name && i.price === price);
            if (old) old.qty++; else cart.push({ name, price, qty: 1 });
            draw();
            button.textContent = "Added ✓";
            setTimeout(() => button.textContent = "Add To Cart", 1000);
        });
    });

    bag.addEventListener("click", () => panel.style.display = panel.style.display === "none" ? "block" : "none");
    draw();
})();
