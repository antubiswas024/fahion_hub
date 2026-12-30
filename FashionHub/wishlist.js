// Claude AI change: Wishlist (heart button)
(function () {
    const KEY = "fashionhub-wishlist";
    let liked = [];
    try { liked = JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) {}

    const cards = [...document.querySelectorAll(".product-card")];
    const nameOf = card => card.querySelector("h3").textContent.trim();

    // Claude AI change: je card e heart nai, shekhane heart boshano
    cards.forEach(card => {
        if (card.querySelector(".wishlist")) return;
        card.insertAdjacentHTML("afterbegin", '<button class="wishlist"><i class="fa-regular fa-heart"></i></button>');
    });

    // Claude AI change: navbar er heart e koyta pochondo ta dekhabe
    const navHeart = document.querySelector(".nav-icons .fa-heart").closest("button");
    navHeart.insertAdjacentHTML("beforeend", '<span class="cart-count"></span>');
    navHeart.setAttribute("aria-label", "Wishlist");

    function draw() {
        cards.forEach(card => {
            const on = liked.includes(nameOf(card));
            card.classList.toggle("liked", on);
            card.querySelector(".wishlist i").className = (on ? "fa-solid" : "fa-regular") + " fa-heart";
        });
        navHeart.querySelector(".cart-count").textContent = cards.filter(c => c.classList.contains("liked")).length;
        // Claude AI change: jei section e kono pochondo nai, seta chihnito kora
        document.querySelectorAll(".products").forEach(s =>
            s.classList.toggle("no-liked", !s.querySelector(".product-card.liked")));
    }

    cards.forEach(card => card.querySelector(".wishlist").addEventListener("click", () => {
        const name = nameOf(card);
        liked = liked.includes(name) ? liked.filter(n => n !== name) : [...liked, name];
        try { localStorage.setItem(KEY, JSON.stringify(liked)); } catch (e) {}
        draw();
    }));

    // Claude AI change: navbar heart click = shudhu pochonder product, abar click = shob
    navHeart.addEventListener("click", () => {
        if (!document.body.classList.contains("show-liked") && !document.querySelector(".product-card.liked")) {
            alert("Age kono product er heart e click koro");
            return;
        }
        if (document.body.classList.toggle("show-liked"))
            document.querySelector(".products:not(.no-liked)").scrollIntoView({ behavior: "smooth" });
    });

    // Claude AI change: Home / Men / Women click korle wishlist view bondho
    document.querySelectorAll("[data-filter]").forEach(link =>
        link.addEventListener("click", () => document.body.classList.remove("show-liked")));

    draw();
})();
