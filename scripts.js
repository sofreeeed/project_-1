const modal = document.querySelector("#videoModal");
const video = document.querySelector("#modalVideo");
const closeBtn = document.querySelector("#closeModal");
const cards = document.querySelectorAll("[data-video]");
const gallery = document.querySelector("#gallery");

const preloaded = new Set();

function preload(url) {
    if (!url || preloaded.has(url)) return;
    preloaded.add(url);

    const link = document.createElement("link");
    link.rel = "prefetch";
    link.as = "video";
    link.href = url;
    document.head.appendChild(link);
}

function getUrl(card) {
    return card.dataset.video.replace(/\\/g, "/");
}

if (gallery && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                Array.from(cards).slice(0, 2).forEach((card) => {
                    preload(getUrl(card));
                });
                observer.disconnect();
            }
        });
    }, { rootMargin: "200px" });

    observer.observe(gallery);
}

cards.forEach((card) => {
    const url = getUrl(card);

    card.addEventListener("mouseenter", () => {
        preload(url);
    });

    card.addEventListener("click", () => {
        video.src = url;
        modal.showModal();
        video.play();
    });
});

closeBtn.addEventListener("click", () => modal.close());

modal.addEventListener("close", () => {
    video.pause();
    video.removeAttribute("src");
    video.load();
});
