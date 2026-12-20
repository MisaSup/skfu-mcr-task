"use strict";

const find = selector => document.querySelector(selector);
const storageKey = "starfinder.character.v1";
const races = ["Андроид", "Веск", "Исоки", "Лашунта", "Человек", "Ширрен"];
const sample = {
    hero: "Кайра Вега", alias: "Искра", race: "Андроид", role: "Оперативник",
    style: "Разведка", level: 3, date: "2026-12-12", player: "Алекс",
    email: "alex@example.com", consent: false,
    story: "Кайра выросла среди доков станции «Авессалом». Однажды она перехватила сигнал с корабля, пропавшего задолго до её активации. В сообщении звучал её собственный голос. Теперь Кайра ищет этот корабль."
};

function readProfile() {
    try {
        return JSON.parse(localStorage.getItem(storageKey));
    } catch {
        return null;
    }
}

let saved = readProfile();
const menu = find(".menu");
const links = find("#links");

function setMenu(open) {
    links.classList.toggle("open", open);
    menu.setAttribute("aria-expanded", String(open));
}
menu.onclick = () => setMenu(!links.classList.contains("open"));
document.addEventListener("click", event => {
    if (!event.target.closest("header")) setMenu(false);
});
document.addEventListener("keydown", event => {
    if (event.key === "Escape") setMenu(false);
});

// Бросок двадцатигранного кубика
const dialog = find("#roll");
function roll() {
    find("output").textContent = Math.floor(Math.random() * 20) + 1;
}
find(".dice").onclick = () => {
    setMenu(false);
    roll();
    dialog.showModal();
};
find("#roll .primary").onclick = roll;
find(".close").onclick = () => dialog.close();

const cards = find(".cards");
if (cards) {
    if (saved) find("#create").firstChild.textContent = "Изменить анкету ";
    function scrollCards(direction) {
        const step = cards.children[1].offsetLeft - cards.children[0].offsetLeft;
        cards.scrollBy({ left: direction * step, behavior: "smooth" });
    }
    function updateControls() {
        find("#prev").disabled = cards.scrollLeft < 2;
        find("#next").disabled = cards.scrollWidth - cards.clientWidth - cards.scrollLeft < 2;
    }
    find("#prev").onclick = () => scrollCards(-1);
    find("#next").onclick = () => scrollCards(1);
    cards.addEventListener("scroll", updateControls);
    window.addEventListener("resize", updateControls);
    updateControls();
}

// В браузере хранится только соль и проверочное значение пароля.
async function makeVerifier(password, salt = crypto.getRandomValues(new Uint8Array(16))) {
    const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password),
        "PBKDF2", false, ["deriveBits"]);
    const bits = await crypto.subtle.deriveBits({
        name: "PBKDF2", salt: new Uint8Array(salt), iterations: 600000, hash: "SHA-256"
    }, key, 256);
    return { salt: Array.from(salt), value: Array.from(new Uint8Array(bits)).join(".") };
}

function showPortrait(race, photo) {
    const portrait = find(".portrait");
    portrait.className = "portrait r" + races.indexOf(race);
    portrait.style.backgroundImage = photo ? 'url("' + photo + '")' : "";
    portrait.style.backgroundSize = photo ? "cover" : "";
    portrait.style.backgroundPosition = photo ? "center" : "";
}

// Уменьшаем загруженное изображение для локального хранения.
async function resizePhoto(file) {
    const image = await createImageBitmap(file);
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 512;
    const side = Math.min(image.width, image.height);
    canvas.getContext("2d").drawImage(image, (image.width - side) / 2,
        (image.height - side) / 2, side, side, 0, 0, 512, 512);
    image.close();
    return canvas.toDataURL("image/jpeg", 0.88);
}

const form = find("#character");
if (form) {
    const fields = form.elements;
    const message = find("[role=alert]");
    const submit = find("[type=submit]");
    const remove = find(".text-btn");
    let photo;
    let pending = 0;
    function updatePortrait() {
        showPortrait(fields.race.value, photo);
        remove.hidden = !photo;
    }
    function restore() {
        pending++;
        submit.disabled = false;
        message.textContent = "";
        if (saved) {
            for (const name of ["hero", "alias", "race", "role", "level", "date",
                "style", "story", "player", "email"]) {
                fields.namedItem(name).value = saved[name];
            }
            fields.consent.checked = saved.consent;
            find("#firstPass").hidden = true;
            fields.password.disabled = true;
        }
        const choice = new URLSearchParams(location.search).get("race");
        if (choice !== null && races[choice]) fields.race.value = races[choice];
        photo = saved?.photo || "";
        if (saved && fields.race.value !== saved.race) photo = "";
        updatePortrait();
    }
    restore();
    form.onreset = () => queueMicrotask(restore);
    fields.race.onchange = updatePortrait;
    remove.onclick = () => {
        pending++;
        submit.disabled = false;
        fields.photo.value = "";
        photo = "";
        message.textContent = "";
        updatePortrait();
    };
    fields.photo.onchange = async () => {
        const file = fields.photo.files[0];
        if (!file) return;
        const current = ++pending;
        submit.disabled = true;
        message.textContent = "";
        try {
            const result = await resizePhoto(file);
            if (current === pending) {
                photo = result;
                updatePortrait();
            }
        } catch {
            fields.photo.value = "";
            message.textContent = "Не удалось открыть портрет. Выбери изображение JPG, PNG или WebP.";
        } finally {
            if (current === pending) submit.disabled = false;
        }
    };
    form.onsubmit = async event => {
        event.preventDefault();
        submit.disabled = true;
        const data = new FormData(form);
        const record = { photo, consent: fields.consent.checked };
        for (const name of ["hero", "alias", "race", "role", "level", "date",
            "style", "story", "player", "email"]) {
            record[name] = data.get(name).trim();
        }
        try {
            record.verifier = readProfile()?.verifier || await makeVerifier(data.get("password"));
            localStorage.setItem(storageKey, JSON.stringify(record));
            location.href = "profile.html";
        } catch {
            message.textContent = "Не удалось сохранить профиль. Разреши хранение данных сайта и открой его через HTTPS или localhost.";
            submit.disabled = false;
        }
    };
}

if (find("#profile")) {
    const data = saved || sample;
    const passwordForm = find("#passwordForm");
    if (!saved) {
        find("#mode").textContent = "Пример профиля";
        find("#edit").textContent = "Создать персонажа";
        find("#passHint").textContent = "Чтобы изменить пароль, сначала создай свой профиль.";
        for (const element of passwordForm.elements) element.disabled = true;
    }
    showPortrait(data.race, data.photo);
    document.querySelectorAll("[data-field]").forEach(node => {
        const field = node.dataset.field;
        let value = data[field];
        if (field === "date") value = value.split("-").reverse().join(".");
        if (field === "consent") value = value ? "Да" : "Нет";
        node.textContent = value || "—";
    });
    passwordForm.onsubmit = async event => {
        event.preventDefault();
        const status = find("[role=status]");
        const button = find("#passwordForm button");
        const {current, next, repeat} = passwordForm.elements;
        status.classList.remove("success");
        if (next.value !== repeat.value) {
            status.textContent = "Новые пароли не совпадают.";
            return;
        }
        if (next.value === current.value) {
            status.textContent = "Новый пароль должен отличаться от текущего.";
            return;
        }
        button.disabled = true;
        status.textContent = "Проверка…";
        try {
            const record = readProfile();
            const newPassword = next.value;
            const check = await makeVerifier(current.value, record.verifier.salt);
            if (check.value !== record.verifier.value) {
                status.textContent = "Неверный текущий пароль.";
                return;
            }
            record.verifier = await makeVerifier(newPassword);
            localStorage.setItem(storageKey, JSON.stringify(record));
            passwordForm.reset();
            status.classList.add("success");
            status.textContent = "Пароль изменён.";
        } catch {
            status.textContent = "Не удалось обновить пароль. Проверь настройки браузера.";
        } finally {
            button.disabled = false;
        }
    };
}

// При возврате из истории показываем актуальное состояние анкеты.
window.addEventListener("pageshow", event => {
    if (event.persisted && JSON.stringify(readProfile()) !== JSON.stringify(saved)) location.reload();
});
