import { LINKS, PHOTOS, SKILLS, SONGS } from "./content.js";

function makeElement<K extends keyof HTMLElementTagNameMap>(tag: K, text = "", cls = "") {
    const el = document.createElement(tag);
    el.textContent = text;
    if (cls) el.className = cls;
    return el;
}

const ICON_CDN = "https://cdn.jsdelivr.net/gh/selfhst/icons@main/svg/";
function getIcon(source: string, name: string): HTMLImageElement {
    const img = makeElement("img");
    img.alt = "";
    img.addEventListener("error", () => img.replaceWith(makeElement("b", name.charAt(0))));
    img.src = source.includes("/") ? source : `${ICON_CDN}${source}.svg`;
    return img;
}

for (const link of LINKS) {
    const li = makeElement("li");
    const a = makeElement("a");
    a.href = link.url;
    a.rel = "me";
    a.setAttribute("aria-label", link.name);
    a.append(getIcon(link.icon, link.name));
    li.append(a);

    document.getElementById("link-list")!.append(li);
}

// Songs
function coverUrl(source: string): string {
    const coverInfo = /musicbrainz\.org\/(release|release-group)\/([0-9a-f-]{36})/.exec(source)!;
    return `https://coverartarchive.org/${coverInfo[1]}/${coverInfo[2]}/front-250`;
}

for (const [id, song] of Object.entries(SONGS)) {
    const band = document.querySelector(`#${id} .title`)!;
    const link = makeElement("a", "", "song");
    link.href = song.url;
    link.target = "_blank";
    link.rel = "noopener";
    link.setAttribute("aria-label", `${song.song} by ${song.artist}`);

    const text = makeElement("span");
    text.append(makeElement("b", song.song), makeElement("small", song.artist));

    const cover = makeElement("span", "", "cover");
    const src = coverUrl(song.cover);
    const img = makeElement("img");
    img.alt = "";
    img.addEventListener("error", () => cover.replaceChildren(makeElement("b", "♪")));
    img.src = src;
    cover.append(img);

    link.append(text, cover);
    band.append(link);
}

// Skills
for (const skill of SKILLS) {
    const text = makeElement("p");
    text.innerHTML = skill.text;
    const li = makeElement("li");
    li.append(getIcon(skill.icon, skill.name), makeElement("h3", skill.name), text);
    document.getElementById("skill-list")!.append(li);
}

function startDeck(): void {
    const COLORS = ["peach", "sapphire", "green", "mauve", "yellow", "pink"];
    const box = document.getElementById("cards")!;
    const deck = box.closest<HTMLElement>(".deck")!;
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    let top = 0;
    let busy = false;
    let drag: { x: number; dx: number; card: HTMLElement } | null = null;

    const cards = PHOTOS.map((photo, i) => {
        const card = makeElement("figure", "", "card");
        card.style.setProperty("--card", `var(--${COLORS[i % COLORS.length]})`);
        const img = makeElement("img");
        img.alt = photo.alt;
        img.draggable = false;

        img.addEventListener("error", () => {
            const empty = makeElement("div", "", "empty");
            empty.append(makeElement("b", `Photo ${i + 1}`), makeElement("span", photo.file));
            img.replaceWith(empty);
        });
        img.src = photo.file;
        card.append(img);
        if (photo.caption) card.append(makeElement("figcaption", photo.caption));
        box.append(card);
        return card;
    });

    const wrap = (i: number) => (i + cards.length) % cards.length;

    function stack(): void {
        cards.forEach((card, i) => {
            const at = wrap(i - top);
            card.dataset["at"] = String(Math.min(at, 3));
            card.setAttribute("aria-hidden", String(at !== 0));
        });
        document.getElementById("deck-count")!.textContent = `${top + 1} of ${cards.length}`;
    }

    function go(way: 1 | -1, side = -1): void {
        const card = cards[way > 0 ? top : wrap(top - 1)];
        if (busy || cards.length < 2 || !card) return;
        const move = () => {
            top = wrap(top + way);
            stack();
        };
        if (still.matches) {
            move();
            return;
        }
        busy = true;
        card.style.setProperty("--fly", `${side * 115}%`);
        card.style.setProperty("--turn", String(side));
        if (way > 0) {
            card.classList.add("away");
            setTimeout(() => {
                card.classList.remove("away");
                move();
                busy = false;
            }, 300);
        } else {
            card.classList.add("held", "away");
            void card.offsetWidth;
            card.classList.remove("held", "away");
            move();
            setTimeout(() => {
                busy = false;
            }, 300);
        }
    }

    box.addEventListener("pointerdown", (e) => {
        const card = cards[top];
        if (busy || e.button || !card) return;
        drag = { x: e.clientX, dx: 0, card };
        box.setPointerCapture(e.pointerId);
    });
    box.addEventListener("pointermove", (e) => {
        if (!drag) return;
        drag.dx = e.clientX - drag.x;
        drag.card.classList.add("held");
        drag.card.style.transform = `translateX(${drag.dx}px) rotate(${drag.dx * 0.04}deg)`;
    });
    const drop = (cancelled: boolean) => {
        if (!drag) return;
        const { dx, card } = drag;
        drag = null;
        card.classList.remove("held");
        card.style.transform = "";
        if (cancelled) return;
        if (Math.abs(dx) < 6)
            go(1); // a click
        else if (Math.abs(dx) > 70) go(1, Math.sign(dx)); // a swipe
    };
    box.addEventListener("pointerup", () => drop(false));
    box.addEventListener("pointercancel", () => drop(true));

    document.getElementById("next")!.addEventListener("click", () => go(1));
    document.getElementById("prev")!.addEventListener("click", () => go(-1));
    deck.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
    });

    stack();
}
startDeck();

// Contact
const year = document.getElementById("year")!;
year.textContent = String(new Date().getFullYear());

const copy = document.getElementById("copy")!;
const email = document.getElementById("email")!;
copy.addEventListener("click", async () => {
    try {
        await navigator.clipboard.writeText(email.textContent.trim());
        copy.textContent = "Copied";
    } catch {
        copy.textContent = "Copy failed, select it above";
    }
    setTimeout(() => {
        copy.textContent = "Copy email";
    }, 2000);
});
