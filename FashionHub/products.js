// Claude AI change: product er info, details page, search ar filter
(function () {
    /* ---- EKHANE NIJER INFO BOSHAO (nicher gulo udahoron) ---- */
    const DEFAULTS = {
        jacket:  { description: "Aramdayok ar stylish jacket, protidin porar moto.", sizes: ["S","M","L","XL"], colors: ["Black","Brown","Green"], stock: 10 },
        dress:   { description: "Halka kapor er summer outfit, gorome aram dibe.", sizes: ["S","M","L","XL"], colors: ["White","Blue","Red"], stock: 10 },
        blazer:  { description: "Office ba onushthan er jonno smart blazer.", sizes: ["M","L","XL","XXL"], colors: ["Navy","Grey","Black"], stock: 10 },
        perfume: { description: "Dirghokkhon thake emon sugondhi.", sizes: ["100 ml"], colors: [], stock: 10 },
        punjabi: { description: "Aramdayok kapor er punjabi, utshob ar onushthan er jonno.", sizes: ["M", "L", "XL", "XXL"], colors: ["White", "Black", "Maroon"], stock: 10 },
        shirt: { description: "Office ba casual porar jonno smart shirt.", sizes: ["M", "L", "XL", "XXL"], colors: ["White", "Blue", "Black"], stock: 10 },
        threepiece: { description: "Sundor design er aramdayok three piece.", sizes: ["M", "L", "XL"], colors: ["Red", "Blue", "Green"], stock: 10 },
        sari: { description: "Utshob ar onushthan er jonno sundor sari.", sizes: [], colors: ["Red", "Blue", "Green"], stock: 10 },
        shoes: { description: "Aramdayok ar tekshoi juta.", sizes: ["38", "39", "40", "41", "42", "43"], colors: ["Black", "Brown", "White"], stock: 10 },
        watch: { description: "Stylish ghori, protidin porar moto.", sizes: [], colors: ["Black", "Silver", "Gold"], stock: 10 },
        bag: { description: "Dorkari jinis rakhar jonno stylish bag.", sizes: [], colors: ["Black", "Brown"], stock: 10 },
        sunglass: { description: "Rode chokh ke aram dey emon stylish sunglass.", sizes: [], colors: ["Black", "Brown"], stock: 10 }
    };
    // Product er naam onujayi alada info. stock: 0 dile "Stock Out" dekhabe
    const PRODUCTS = {
        "Green Casual Jacket": { colors: ["Green"], stock: 5 },
        "Camel Long Coat": { colors: ["Camel"], stock: 0 }
    };

    const page = location.pathname.split("/").pop().replace(".html", "");

    // ---- Category page: search, filter, details page e jawa ----
    const list = document.querySelector(".category-page .producte-grid");
    if (list) {
        const cards = [...list.querySelectorAll(".product-card")];
        const priceOf = c => Number(c.querySelector("strong").textContent.replace(/[^0-9]/g, ""));
        const bar = document.createElement("div");
        bar.className = "filter-bar";
        bar.innerHTML = '<input type="search" placeholder="Search..." aria-label="Search">' +
            '<select aria-label="Price"><option value="">Shob dam</option><option value="1000">৳ 1,000 porjonto</option><option value="5000">৳ 5,000 porjonto</option><option value="8000">৳ 8,000 porjonto</option></select>' +
            '<select aria-label="Sort"><option value="">Sort</option><option value="1">Kom dam age</option><option value="-1">Beshi dam age</option></select><p hidden>Kichu pawa jay ni</p>';
        list.before(bar);
        const search = bar.querySelector("input"), [max, sort] = bar.querySelectorAll("select");
        function apply() {
            const text = search.value.trim().toLowerCase();
            const order = Number(sort.value);
            (order ? [...cards].sort((a, b) => (priceOf(a) - priceOf(b)) * order) : cards).forEach(c => list.append(c));
            let found = 0;
            cards.forEach(c => {
                const show = c.querySelector("h3").textContent.toLowerCase().includes(text) && (!max.value || priceOf(c) <= Number(max.value));
                c.style.display = show ? "" : "none";
                if (show) found++;
            });
            bar.querySelector("p").hidden = found > 0;
        }
        bar.addEventListener("input", apply);
        cards.forEach(card => {
            card.style.cursor = "pointer";
            card.addEventListener("click", event => {
                if (event.target.closest("button, .qty-box")) return;
                location.href = "product.html?" + new URLSearchParams({
                    type: page, name: card.querySelector("h3").textContent.trim(),
                    price: priceOf(card), img: card.querySelector("img").getAttribute("src")
                });
            });
        });
    }

    // ---- Product details page ----
    const detail = document.querySelector(".detail");
    if (!detail) return;
    const q = new URLSearchParams(location.search);
    const name = q.get("name");
    if (!name) { location.href = "index.html"; return; }
    const info = { ...(DEFAULTS[q.get("type")] || DEFAULTS.jacket), ...PRODUCTS[name] };
    const img = q.get("img") || "";

    document.title = name + " - FashionHub";
    detail.querySelector("h3").textContent = name;
    detail.querySelector("strong").textContent = "৳ " + Number(q.get("price")).toLocaleString("en-US");
    detail.querySelector(".desc").textContent = info.description;
    detail.querySelector(".stock").textContent = info.stock > 0 ? "Stock e ache: " + info.stock + " ta" : "Stock Out";
    detail.dataset.stock = info.stock;

    // Onek chobi: jacket.jpg er sathe jacket_2.jpg, jacket_3.jpg, jacket_4.jpg rakhle nije nije ashbe
    const main = detail.querySelector(".main-img");
    main.src = img;
    main.alt = name;
    const extra = img.startsWith("data:") ? [] : [2, 3, 4].map(n => img.replace(/(\.\w+)$/, "_" + n + "$1"));
    (info.images || [img, ...extra]).forEach(src => {
        const thumb = document.createElement("img");
        thumb.alt = name;
        thumb.onerror = () => thumb.remove();
        thumb.onclick = () => { main.src = src; detail.querySelector(".main-img + img").hidden = true; };
        thumb.src = src;
        detail.querySelector(".thumbs").append(thumb);
    });

    // Claude AI change START: ek chobi-tei rong bodlano (shirt_1.jpg er jonno shirt_1_cut.png lagbe)
    const FILTERS = {
        Blue: "brightness(.65) sepia(1) saturate(5) hue-rotate(175deg)",
        Red: "brightness(.75) sepia(1) saturate(7) hue-rotate(-40deg)",
        Green: "brightness(.8) sepia(1) saturate(4) hue-rotate(70deg)",
        Maroon: "brightness(.45) sepia(1) saturate(6) hue-rotate(-45deg)",
        Brown: "brightness(.6) sepia(1) saturate(2.5) hue-rotate(-10deg)",
        Gold: "brightness(.95) sepia(1) saturate(3)",
        Silver: "grayscale(1) brightness(.9)",
        Grey: "grayscale(1) brightness(.65)",
        Black: "grayscale(1) brightness(.25)"
    };
    const wrap = document.createElement("div");
    wrap.style.position = "relative";
    main.before(wrap);
    const cut = document.createElement("img");
    cut.alt = "";
    cut.hidden = true;
    cut.style.cssText = "position:absolute;top:0;left:0;width:100%;height:100%";
    wrap.append(main, cut);
    function tint(color) {
        if (!FILTERS[color]) { cut.hidden = true; return; }   // White = ashol chobi
        cut.style.filter = FILTERS[color];
        cut.onload = () => cut.hidden = chosen.Color !== color;
        cut.onerror = () => cut.hidden = true;
        cut.src = img.replace(/\.\w+$/, "_cut.png") + "?" + color;
    }
    // Claude AI change END

    const chosen = {};
    const groups = [["Size", info.sizes], ["Color", info.colors]].filter(g => g[1].length);
    if (groups.length) detail.dataset.pick = "1";
    groups.forEach(([label, values]) => {
        const row = document.createElement("div");
        row.className = "options";
        row.append(label + ": ");
        values.forEach(value => {
            const b = document.createElement("button");
            b.type = "button";
            b.textContent = value;
            b.onclick = () => {
                row.querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b));
                chosen[label] = value;
                // Claude AI change START: color onujayi chobi bodlano (shirt_1.jpg -> shirt_1_blue.jpg)
                if (label === "Color" && !img.startsWith("data:")) {
                    const src = img.replace(/(\.\w+)$/, "_" + value.toLowerCase() + "$1");
                    const test = new Image();
                    test.onload = () => { if (chosen.Color === value) main.src = src; };
                    test.onerror = () => { if (chosen.Color === value) { main.src = img; tint(value); } };   // alada chobi na thakle rong bodlao
                    cut.hidden = true;
                    test.src = src;
                }
                // Claude AI change END
                if (Object.keys(chosen).length === groups.length)
                    detail.dataset.variant = groups.map(g => chosen[g[0]]).join(", ");
            };
            row.append(b);
        });
        detail.querySelector(".choices").append(row);
    });
    if (info.stock <= 0) detail.classList.add("sold-out");
})();
