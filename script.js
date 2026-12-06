document.addEventListener("DOMContentLoaded", () => {
    // 1. Checklist interattiva
    const headings = document.querySelectorAll("h2");
    let checklistUl = null;

    headings.forEach((h2) => {
        if (h2.textContent.trim().toLowerCase().includes("checklist")) {
            checklistUl = h2.nextElementSibling;
        }
    });

    if (checklistUl && checklistUl.tagName === "UL") {
        const items = checklistUl.querySelectorAll("li");

        const counter = document.createElement("p");
        counter.id = "checklist-counter";
        counter.style.fontWeight = "700";
        checklistUl.parentNode.insertBefore(counter, checklistUl);

        function updateCounter() {
            const completed = Array.from(items).filter((li) =>
                li.textContent.includes("✓")
            ).length;
            counter.textContent = `Completati: ${completed} su ${items.length}`;
        }

        items.forEach((li) => {
            li.style.cursor = "pointer";
            li.title = "Clicca per cambiare stato";

            li.addEventListener("click", () => {
                if (li.textContent.includes("✓")) {
                    li.textContent = li.textContent.replace("✓", "✗");
                } else if (li.textContent.includes("✗")) {
                    li.textContent = li.textContent.replace("✗", "✓");
                }
                updateCounter();
            });
        });

        updateCounter();
    }

    // 2. Conto alla rovescia per il DevFest (12 Dicembre 2026)
    const eventDate = new Date("2026-12-12T09:00:00");
    const now = new Date();
    const diffMs = eventDate - now;
    const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));

    const header = document.querySelector("header");
    if (header) {
        const countdownBadge = document.createElement("p");
        if (diffDays > 1) {
            countdownBadge.textContent = `⏳ Mancano ${diffDays} giorni al DevFest 2026`;
        } else if (diffDays === 1) {
            countdownBadge.textContent = `⏳ Domani è il giorno del DevFest 2026!`;
        } else if (diffDays === 0) {
            countdownBadge.textContent = `⚡ Il DevFest 2026 è oggi!`;
        } else {
            countdownBadge.textContent = `✔ Evento del 12 Dicembre 2026 concluso`;
        }
        header.appendChild(countdownBadge);
    }

    // 3. Bottone + piccola finestra modale per finto "Contattaci"
    const main = document.querySelector("main");
    if (main) {
        // Bottone in fondo a <main>
        const triggerWrapper = document.createElement("div");
        triggerWrapper.style.marginTop = "24px";

        const openBtn = document.createElement("button");
        openBtn.type = "button";
        openBtn.id = "open-contact-btn";
        openBtn.textContent = "Contattaci";
        openBtn.style.padding = "10px 20px";
        openBtn.style.cursor = "pointer";
        openBtn.style.fontWeight = "700";

        triggerWrapper.appendChild(openBtn);
        main.appendChild(triggerWrapper);

        // Sfondo scuro + piccola finestra modale (nascosta all'avvio)
        const backdrop = document.createElement("div");
        backdrop.id = "contact-modal-backdrop";
        backdrop.style.display = "none";
        backdrop.style.position = "fixed";
        backdrop.style.inset = "0";
        backdrop.style.backgroundColor = "rgba(0, 0, 0, 0.75)";
        backdrop.style.alignItems = "center";
        backdrop.style.justifyContent = "center";
        backdrop.style.padding = "16px";
        backdrop.style.zIndex = "1000";

        backdrop.innerHTML = `
      <div id="contact-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" style="position: relative; width: 100%; max-width: 440px; padding: 24px; background-color: #0e131f; border: 1px solid #00f0ff; box-shadow: 0 0 24px rgba(0, 240, 255, 0.25);">
        <button type="button" id="close-contact-btn" aria-label="Chiudi finestra" style="position: absolute; top: 12px; right: 14px; background: transparent; border: none; color: #ff7b00; font-size: 1.4rem; cursor: pointer; font-weight: 700;">×</button>
        <h2 id="modal-title" style="margin-top: 0;">Contattaci</h2>
        <p style="font-size: 0.95rem;">Simulazione locale: nessun dato viene inviato realmente online.</p>
        <form id="fake-contact-form">
          <div style="margin-bottom: 12px;">
            <label for="contact-name" style="display: block; margin-bottom: 4px;">Nome</label>
            <input type="text" id="contact-name" name="name" required placeholder="Es. K" style="width: 100%; padding: 8px 10px;">
          </div>
          <div style="margin-bottom: 12px;">
            <label for="contact-email" style="display: block; margin-bottom: 4px;">Email</label>
            <input type="email" id="contact-email" name="email" required placeholder="nome@esempio.it" style="width: 100%; padding: 8px 10px;">
          </div>
          <div style="margin-bottom: 14px;">
            <label for="contact-message" style="display: block; margin-bottom: 4px;">Messaggio</label>
            <textarea id="contact-message" name="message" rows="3" required placeholder="Scrivi qui il tuo messaggio..." style="width: 100%; padding: 8px 10px;"></textarea>
          </div>
          <button type="submit" style="padding: 10px 18px; cursor: pointer; font-weight: 700;">Invia messaggio</button>
        </form>
        <p id="contact-feedback" style="margin-top: 14px; margin-bottom: 0; font-weight: 700;" aria-live="polite"></p>
      </div>
    `;

        document.body.appendChild(backdrop);

        const closeBtn = document.getElementById("close-contact-btn");
        const form = document.getElementById("fake-contact-form");
        const feedback = document.getElementById("contact-feedback");

        function openModal() {
            feedback.textContent = "";
            backdrop.style.display = "flex";
            document.getElementById("contact-name").focus();
        }

        function closeModal() {
            backdrop.style.display = "none";
        }

        openBtn.addEventListener("click", openModal);
        closeBtn.addEventListener("click", closeModal);

        // Chiude cliccando sullo sfondo scuro fuori dalla finestra
        backdrop.addEventListener("click", (event) => {
            if (event.target === backdrop) {
                closeModal();
            }
        });

        // Chiude premendo il tasto Esc
        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape" && backdrop.style.display === "flex") {
                closeModal();
            }
        });

        // Simulazione invio
        form.addEventListener("submit", (event) => {
            event.preventDefault();

            const name = document.getElementById("contact-name").value.trim();
            const email = document.getElementById("contact-email").value.trim();
            const ticketCode = Math.floor(1000 + Math.random() * 9000);

            feedback.textContent = `✔ [SIMULAZIONE] Messaggio registrato per ${name} (${email}) — Rif. #DF-${ticketCode}. Nessun invio reale.`;
            form.reset();
        });
    }
})