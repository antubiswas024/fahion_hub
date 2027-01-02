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

    // Claude AI change START: WhatsApp order form
    const SHOP_NUMBER = "8801644356702";   // ekhane tomar WhatsApp number boshao (880 diye, + chara)

    const form = document.createElement("form");
    form.style.cssText = "display:flex;flex-direction:column;gap:8px;margin-top:14px";
    form.innerHTML = '<input name="customer" placeholder="Your Name" required><input name="phone" type="tel" placeholder="Contact Number" required><textarea name="address" placeholder="Address" rows="2" required></textarea><button type="submit" class="cart-btn2">WhatsApp এ অর্ডার করুন</button><small></small>';
    form.querySelectorAll("input,textarea").forEach(f => f.style.cssText = "padding:9px;border:1px solid #e4d7ca;border-radius:10px;font-size:.85rem");
    form.querySelector("button").style.cssText = "padding:11px;background:#641f27;color:#fff;border-radius:20px";

    form.addEventListener("submit", event => {
        event.preventDefault();
        if (!/^\d{11,15}$/.test(SHOP_NUMBER)) {
            form.querySelector("small").textContent = "cart.js এ আগে দোকানের WhatsApp নম্বর বসাও";
            return;
        }
        const data = new FormData(form);
        const lines = cart.map(i => i.name + " x " + i.qty + " = ৳ " + i.price * i.qty);
        const total = cart.reduce((n, i) => n + i.price * i.qty, 0);
        const message = ["নতুন অর্ডার - FashionHub", ...lines, "মোট: ৳ " + total,
            "নাম: " + data.get("customer"), "ফোন: " + data.get("phone"), "ঠিকানা: " + data.get("address")].join("\n");
        // Claude AI change START: order Google Sheet e save kora
        const SHEET_URL = "";   // ekhane Apps Script er Web app URL boshao
        if (SHEET_URL) fetch(SHEET_URL, {
            method: "POST", mode: "no-cors", keepalive: true,
            body: new URLSearchParams({ name: data.get("customer"), phone: data.get("phone"), address: data.get("address"), items: lines.join(", "), total })
        }).catch(() => {});
        // Claude AI change END
        // Claude AI change START: dashboard er jonno order ar info ei browser e save
        try {
            const orders = JSON.parse(localStorage.getItem("fashionhub-orders")) || [];
            orders.unshift({ date: new Date().toLocaleString("en-GB"), items: lines, total, name: data.get("customer"), phone: data.get("phone"), address: data.get("address") });
            localStorage.setItem("fashionhub-orders", JSON.stringify(orders));
            localStorage.setItem("fashionhub-customer", JSON.stringify({ name: data.get("customer"), phone: data.get("phone"), address: data.get("address") }));
        } catch (e) {}
        // Claude AI change END
        window.open("https://wa.me/" + SHOP_NUMBER + "?text=" + encodeURIComponent(message), "_blank");
    });
    // Claude AI change END

    // Claude AI change: ager info form e nije boshbe
    try {
        const saved = JSON.parse(localStorage.getItem("fashionhub-customer")) || {};
        form.elements.customer.value = saved.name || "";
        form.elements.phone.value = saved.phone || "";
        form.elements.address.value = saved.address || "";
    } catch (e) {}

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
        if (cart.length) panel.append(form);
        const account = el("a", "👤 My Dashboard", "display:block;margin-top:14px;color:#641f27;font-weight:600");   // Claude AI change
        account.href = "dashboard.html";
        panel.append(account);
    }

    document.querySelectorAll(".cart-btn").forEach(button => {
        // Claude AI change START: Add To Cart er pashe plus / minus
        const box = el("div", "");
        box.className = "qty-box";
        const minus = el("button", "−"), num = el("span", "1"), plus = el("button", "+");
        minus.type = plus.type = "button";
        minus.setAttribute("aria-label", "Komao");
        plus.setAttribute("aria-label", "Barao");
        minus.onclick = () => num.textContent = Math.max(1, Number(num.textContent) - 1);
        plus.onclick = () => num.textContent = Number(num.textContent) + 1;
        box.append(minus, num, plus);
        box.addEventListener("click", event => event.stopPropagation());   // page jeno na khule
        // Claude AI change: home page e (jekhane .hero ache) plus / minus dekhabe na, shudhu vitorer page e
        if (!document.querySelector(".hero")) button.before(box);
        // Claude AI change END
        button.addEventListener("click", () => {
            const qty = Number(num.textContent);
            const card = button.closest(".product-card");
            // Claude AI change START: size / color / stock
            const say = text => { button.textContent = text; setTimeout(() => button.textContent = "Add To Cart", 1500); };
            if (card.dataset.pick && !card.dataset.variant) return say("Age size / color bachai koro");
            const title = card.querySelector("h3").textContent.trim();
            const name = card.dataset.variant ? title + " (" + card.dataset.variant + ")" : title;
            const already = cart.filter(i => i.name === title || i.name.startsWith(title + " (")).reduce((n, i) => n + i.qty, 0);
            if (card.dataset.stock && already + qty > Number(card.dataset.stock)) return say("Eto stock nai");
            // Claude AI change END
            const price = Number(card.querySelector("strong").textContent.replace(/[^0-9]/g, ""));
            const old = cart.find(i => i.name === name && i.price === price);
            if (old) old.qty += qty; else cart.push({ name, price, qty });   // Claude AI change
            num.textContent = 1;
            draw();
            button.textContent = "Added ✓";
            setTimeout(() => button.textContent = "Add To Cart", 1000);
        });
    });

    bag.addEventListener("click", () => panel.style.display = panel.style.display === "none" ? "block" : "none");
    draw();
})();
