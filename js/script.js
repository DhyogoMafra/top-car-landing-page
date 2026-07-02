// Preencha com o número real no formato internacional. Exemplo: "5511999999999".
const WHATSAPP_NUMBER = "";
const DEFAULT_WHATSAPP_MESSAGE = "Olá, quero agendar um serviço na Top Car.";

const buildWhatsAppUrl = (message) => {
    const encodedMessage = encodeURIComponent(message);

    if (WHATSAPP_NUMBER) {
        return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
    }

    return `https://wa.me/?text=${encodedMessage}`;
};

const onlyNumbers = (value) => value.replace(/\D/g, "");

const formatPhone = (value) => {
    const numbers = onlyNumbers(value).slice(0, 11);

    if (numbers.length <= 2) {
        return numbers;
    }

    if (numbers.length <= 6) {
        return `(${numbers.slice(0, 2)}) ${numbers.slice(2)}`;
    }

    if (numbers.length <= 10) {
        return `(${numbers.slice(0, 2)}) ${numbers.slice(2, 6)}-${numbers.slice(6)}`;
    }

    return `(${numbers.slice(0, 2)}) ${numbers.slice(2, 7)}-${numbers.slice(7)}`;
};

const setFieldError = (field, message = "") => {
    const errorElement = document.getElementById(`${field.id}-error`);

    field.classList.toggle("is-invalid", Boolean(message));
    field.setAttribute("aria-invalid", Boolean(message).toString());

    if (errorElement) {
        errorElement.textContent = message;
    }
};

const setStatus = (statusElement, message, type = "") => {
    if (!statusElement) {
        return;
    }

    statusElement.textContent = message;
    statusElement.classList.remove("is-success", "is-error");

    if (type) {
        statusElement.classList.add(`is-${type}`);
    }
};

const scrollToContact = (focusField = false) => {
    const contactSection = document.getElementById("contato");
    const nameField = document.getElementById("nome");

    contactSection?.scrollIntoView({ behavior: "smooth", block: "start" });

    if (focusField && nameField) {
        window.setTimeout(() => nameField.focus(), 600);
    }
};

document.addEventListener("DOMContentLoaded", () => {
    const header = document.querySelector(".site-header");
    const navLinks = Array.from(document.querySelectorAll(".nav-menu a[href^='#']"));
    const sections = navLinks
        .map((link) => document.querySelector(link.getAttribute("href")))
        .filter(Boolean);
    const form = document.getElementById("contactForm");
    const nameField = document.getElementById("nome");
    const phoneField = document.getElementById("telefone");
    const emailField = document.getElementById("email");
    const messageField = document.getElementById("mensagem");
    const statusElement = form?.querySelector(".form-status");
    const serviceCards = Array.from(document.querySelectorAll(".service-card[data-service]"));
    const whatsappButton = document.querySelector(".whatsapp-float");
    const contactButtons = document.querySelectorAll("[data-focus-contact]");

    const updateHeader = () => {
        header?.classList.toggle("is-scrolled", window.scrollY > 16);
    };

    const updateActiveLink = () => {
        const currentPosition = window.scrollY + 150;
        let currentSectionId = sections[0]?.id;

        sections.forEach((section) => {
            if (currentPosition >= section.offsetTop) {
                currentSectionId = section.id;
            }
        });

        navLinks.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === `#${currentSectionId}`);
        });
    };

    const validateField = (field) => {
        const value = field.value.trim();

        if (field === nameField && value.length < 3) {
            setFieldError(field, "Informe seu nome com pelo menos 3 caracteres.");
            return false;
        }

        if (field === phoneField && onlyNumbers(value).length < 10) {
            setFieldError(field, "Informe um telefone válido com DDD.");
            return false;
        }

        if (field === emailField && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
            setFieldError(field, "Informe um e-mail válido.");
            return false;
        }

        if (field === messageField && value.length < 10) {
            setFieldError(field, "Escreva uma mensagem com pelo menos 10 caracteres.");
            return false;
        }

        setFieldError(field);
        return true;
    };

    const validateForm = () => {
        const fields = [nameField, phoneField, emailField, messageField].filter(Boolean);
        const validations = fields.map(validateField);
        const firstInvalidField = fields.find((field, index) => !validations[index]);

        if (firstInvalidField) {
            firstInvalidField.focus();
            setStatus(statusElement, "Revise os campos destacados antes de enviar.", "error");
            return false;
        }

        return true;
    };

    const buildContactMessage = () => {
        return [
            DEFAULT_WHATSAPP_MESSAGE,
            "",
            `Nome: ${nameField.value.trim()}`,
            `Telefone: ${phoneField.value.trim()}`,
            `E-mail: ${emailField.value.trim()}`,
            `Mensagem: ${messageField.value.trim()}`
        ].join("\n");
    };

    const selectService = (card) => {
        const service = card.dataset.service;

        serviceCards.forEach((item) => item.classList.remove("is-selected"));
        card.classList.add("is-selected");

        if (messageField) {
            messageField.value = `Olá, tenho interesse no serviço de ${service}. Gostaria de agendar uma avaliação.`;
            setFieldError(messageField);
        }

        setStatus(statusElement, `Serviço selecionado: ${service}. Complete seus dados para enviar pelo WhatsApp.`, "success");
        scrollToContact(false);
        window.setTimeout(() => nameField?.focus(), 600);
    };

    phoneField?.addEventListener("input", () => {
        phoneField.value = formatPhone(phoneField.value);
        setFieldError(phoneField);
    });

    [nameField, emailField, messageField].filter(Boolean).forEach((field) => {
        field.addEventListener("input", () => setFieldError(field));
        field.addEventListener("blur", () => validateField(field));
    });

    phoneField?.addEventListener("blur", () => validateField(phoneField));

    form?.addEventListener("submit", (event) => {
        event.preventDefault();

        if (!validateForm()) {
            return;
        }

        const submitButton = form.querySelector("button[type='submit']");
        const whatsAppUrl = buildWhatsAppUrl(buildContactMessage());

        submitButton?.classList.add("is-loading");
        submitButton?.setAttribute("disabled", "true");
        setStatus(statusElement, "Tudo certo. Abrindo o WhatsApp com sua mensagem...", "success");

        window.open(whatsAppUrl, "_blank", "noopener,noreferrer");

        window.setTimeout(() => {
            submitButton?.classList.remove("is-loading");
            submitButton?.removeAttribute("disabled");
        }, 900);
    });

    serviceCards.forEach((card) => {
        card.addEventListener("click", () => selectService(card));

        card.addEventListener("keydown", (event) => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                selectService(card);
            }
        });
    });

    contactButtons.forEach((button) => {
        button.addEventListener("click", () => {
            window.setTimeout(() => nameField?.focus(), 600);
        });
    });

    if (whatsappButton) {
        whatsappButton.href = buildWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE);
        whatsappButton.target = "_blank";
        whatsappButton.rel = "noopener noreferrer";
    }

    const revealElements = document.querySelectorAll(".about-content, .about-media, .section-heading, .service-card, form");

    revealElements.forEach((element) => element.classList.add("reveal"));

    if ("IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.18 });

        revealElements.forEach((element) => revealObserver.observe(element));
    } else {
        revealElements.forEach((element) => element.classList.add("is-visible"));
    }

    window.addEventListener("scroll", () => {
        updateHeader();
        updateActiveLink();
    }, { passive: true });

    updateHeader();
    updateActiveLink();
});
