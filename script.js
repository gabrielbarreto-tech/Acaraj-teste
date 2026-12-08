
document.documentElement.classList.add("js");

"use strict";

// ==========================================
// 1. CONFIGURAÇÕES
// ==========================================

let cart = [];
let currentLanguage = "pt";
let nextCartItemId = 1;

const products = {
    d1: {
        name: "Acarajé sem camarão",
        price: 10.00,
        image: "imagem de acarajé do carrinho/sem camarão.png"
    },
    d2: {
        name: "Acarajé com camarão",
        price: 12.00,
        image: "imagem de acarajé do carrinho/Com camarão.png"
    },
    d3: {
        name: "Acarajé sem camarão (prato)",
        price: 12.00,
        image: "imagem de acarajé do carrinho/No prato sem camarão.png"
    },
    d4: {
        name: "Acarajé com camarão (prato)",
        price: 15.00,
        image: "imagem de acarajé do carrinho/com caramão no prato.png"
    },
    d5: {
        name: "Abará",
        price: 12.00,
        image: "imagem de acarajé do carrinho/Abará.png"
    },
    d6: {
        name: "Abará (prato)",
        price: 15.00,
        image: "imagem de acarajé do carrinho/Abará no prato.png"
    }
};


// ==========================================
// 2. PERSONALIZAÇÃO COM / SEM
// ==========================================

// true = Com
// false = Sem
//
// Padrão:
// Sem pimenta
// Com salada
// Com vatapá
// Com caruru

const customizationOptions = [
    {
        key: "pepper",
        default: false,
        names: {
            pt: "Pimenta",
            en: "Pepper",
            es: "Pimienta"
        },
        with: {
            pt: "Com pimenta",
            en: "With pepper",
            es: "Con pimienta"
        },
        without: {
            pt: "Sem pimenta",
            en: "No pepper",
            es: "Sin pimienta"
        }
    },
    {
        key: "salad",
        default: true,
        names: {
            pt: "Salada",
            en: "Salad",
            es: "Ensalada"
        },
        with: {
            pt: "Com salada",
            en: "With salad",
            es: "Con ensalada"
        },
        without: {
            pt: "Sem salada",
            en: "No salad",
            es: "Sin ensalada"
        }
    },
    {
        key: "vatapa",
        default: true,
        names: {
            pt: "Vatapá",
            en: "Vatapá",
            es: "Vatapá"
        },
        with: {
            pt: "Com vatapá",
            en: "With vatapá",
            es: "Con vatapá"
        },
        without: {
            pt: "Sem vatapá",
            en: "No vatapá",
            es: "Sin vatapá"
        }
    },
    {
        key: "caruru",
        default: true,
        names: {
            pt: "Caruru",
            en: "Caruru",
            es: "Caruru"
        },
        with: {
            pt: "Com caruru",
            en: "With caruru",
            es: "Con caruru"
        },
        without: {
            pt: "Sem caruru",
            en: "No caruru",
            es: "Sin caruru"
        }
    }
];


// Cria as opções padrão para cada nova unidade.
function createDefaultCustomizations() {
    const defaults = {};

    customizationOptions.forEach(option => {
        defaults[option.key] = option.default;
    });

    return defaults;
}


// ==========================================
// 3. ELEMENTOS DO SITE
// ==========================================

const $ = selector => document.querySelector(selector);

const cartElement = $("#cart");
const cartItems = $("#cart-items");
const cartCount = $("#cart-count");
const cartTotal = $("#cart-total");
const cartButton = $(".cart-btn");
const cartFoot = $("#cart-foot");

const checkoutButton = $("#checkout");
const clearButton = $("#clear");

const deliveryType = $("#delivery-type");
const addressArea = $("#address-area");
const deliveryStreet = $("#delivery-street");
const deliveryNumber = $("#delivery-number");
const deliveryComplement = $("#delivery-complement");

const attendant = $("#attendant");
const toast = $("#toast");

const customerNameInput = $("#cust-name");

// Remove a antiga personalização geral.
document.querySelector(".custom-order")?.remove();


// ==========================================
// 4. IDIOMAS E TRADUÇÕES
// ==========================================

function detectLanguage() {
    const language = (
        document.documentElement.lang || "pt"
    ).toLowerCase();

    if (language.startsWith("en")) return "en";
    if (language.startsWith("es")) return "es";

    return "pt";
}

function getText(key, fallback) {
    const translation = window.TEXT?.[key]?.[currentLanguage];

    return typeof translation === "string"
        ? translation
        : fallback;
}

function getProductName(id) {
    const product = products[id];

    if (!product) return "Produto";

    const number = Number(id.replace("d", ""));
    const key = `dish${number}`;

    return getText(key, product.name);
}


// Retorna o nome do ingrediente.
function getIngredientName(option) {
    return option.names[currentLanguage] || option.names.pt;
}


// Retorna Com ou Sem conforme a escolha.
function getOptionLabel(option, isWith) {
    const labels = isWith ? option.with : option.without;

    return labels[currentLanguage] || labels.pt;
}


// Textos gerais do carrinho.
function getCartText(key) {
    const translations = {
        unit: {
            pt: "Unidade",
            en: "Unit",
            es: "Unidad"
        },
        customize: {
            pt: "Personalize esta unidade:",
            en: "Customize this unit:",
            es: "Personaliza esta unidad:"
        },
        remove: {
            pt: "Remover esta unidade",
            en: "Remove this unit",
            es: "Eliminar esta unidad"
        },
        empty: {
            pt: "Seu carrinho está vazio. Escolha seu acarajé favorito!",
            en: "Your cart is empty. Choose your favorite acarajé!",
            es: "Tu carrito está vacío. ¡Elige tu acarajé favorito!"
        },
        total: {
            pt: "TOTAL",
            en: "TOTAL",
            es: "TOTAL"
        },
        customer: {
            pt: "CLIENTE",
            en: "CUSTOMER",
            es: "CLIENTE"
        },
        order: {
            pt: "MEU PEDIDO",
            en: "MY ORDER",
            es: "MI PEDIDO"
        },
        customization: {
            pt: "Personalização",
            en: "Customization",
            es: "Personalización"
        },
        delivery: {
            pt: "FORMA DE RECEBIMENTO",
            en: "RECEIVING METHOD",
            es: "FORMA DE ENTREGA"
        },
        deliveryAddress: {
            pt: "ENDEREÇO",
            en: "ADDRESS",
            es: "DIRECCIÓN"
        },
        street: {
            pt: "Rua",
            en: "Street",
            es: "Calle"
        },
        number: {
            pt: "Número",
            en: "Number",
            es: "Número"
        },
        complement: {
            pt: "Complemento",
            en: "Additional information",
            es: "Complemento"
        },
        pickup: {
            pt: "Retirada no local",
            en: "Pickup at location",
            es: "Recoger en el local"
        },
        deliveryType: {
            pt: "Entrega",
            en: "Delivery",
            es: "Entrega"
        },
        confirmation: {
            pt: "Aguardo a confirmação. Obrigado!",
            en: "I await your confirmation. Thank you!",
            es: "Espero su confirmación. ¡Gracias!"
        }
    };

    return translations[key]?.[currentLanguage]
        || translations[key]?.pt
        || "";
}


// ==========================================
// 5. FORMATAÇÃO DE VALORES
// ==========================================

function money(value) {
    return Number(value).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}


// ==========================================
// 6. AVISOS
// ==========================================

let toastTimer;

function showToast(message) {
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2800);
}


// ==========================================
// 7. ABRIR E FECHAR CARRINHO
// ==========================================

function openCart() {
    if (!cartElement) return;

    cartElement.hidden = false;

    cartButton?.setAttribute("aria-expanded", "true");
}

function closeCart() {
    if (!cartElement) return;

    cartElement.hidden = true;

    cartButton?.setAttribute("aria-expanded", "false");
}

cartButton?.addEventListener("click", () => {
    if (cartElement.hidden) {
        openCart();
    } else {
        closeCart();
    }
});

document.querySelectorAll("[data-close]").forEach(button => {
    button.addEventListener("click", closeCart);
});


// ==========================================
// 8. ADICIONAR PRODUTOS PELO CARDÁPIO
// ==========================================

document.querySelectorAll(".dish").forEach(dish => {
    const id = dish.dataset.id;
    const output = dish.querySelector("output");
    const addButton = dish.querySelector(".add");

    if (!products[id] || !output || !addButton) return;

    dish.querySelectorAll("[data-q]").forEach(button => {
        button.addEventListener("click", () => {
            let quantity = Number(output.textContent);

            quantity += Number(button.dataset.q);

            quantity = Math.max(1, Math.min(99, quantity));

            output.textContent = String(quantity);
        });
    });

    addButton.addEventListener("click", () => {
        const quantity = Number(output.textContent);
        const added = addToCart(id, quantity);

        if (added) {
            output.textContent = "1";

            openCart();

            showToast(
                currentLanguage === "en"
                    ? "Product added to cart!"
                    : currentLanguage === "es"
                        ? "¡Producto añadido al carrito!"
                        : "Produto adicionado ao carrinho!"
            );
        }
    });
});


// ==========================================
// 9. ADICIONAR AO CARRINHO
// CADA UNIDADE É INDEPENDENTE
// ==========================================

function addToCart(id, quantity) {
    const product = products[id];

    if (
        !product ||
        !Number.isInteger(quantity) ||
        quantity < 1
    ) {
        return false;
    }

    const currentProductQuantity = cart.filter(
        item => item.id === id
    ).length;

    const availableQuantity = 99 - currentProductQuantity;

    const quantityToAdd = Math.min(
        quantity,
        availableQuantity
    );

    if (quantityToAdd <= 0) {
        showToast(
            currentLanguage === "en"
                ? "Maximum quantity reached for this product."
                : currentLanguage === "es"
                    ? "Se alcanzó la cantidad máxima de este producto."
                    : "Você atingiu o limite de 99 unidades deste produto."
        );

        return false;
    }

    for (let index = 0; index < quantityToAdd; index++) {
        cart.push({
            cartItemId: nextCartItemId++,
            id,

            // Cada unidade começa com sua própria personalização.
            customizations: createDefaultCustomizations()
        });
    }

    renderCart();

    return true;
}


// ==========================================
// 10. REMOVER UMA UNIDADE ESPECÍFICA
// ==========================================

function removeProduct(cartItemId) {
    cart = cart.filter(
        item => item.cartItemId !== cartItemId
    );

    renderCart();
}


// ==========================================
// 11. LIMPAR TODO O CARRINHO
// ==========================================

function clearCart() {
    cart = [];

    renderCart();
}


// ==========================================
// 12. ALTERAR COM / SEM
// ==========================================

function updateCustomization(
    cartItemId,
    optionKey,
    isWith
) {
    const item = cart.find(
        product => product.cartItemId === cartItemId
    );

    if (!item) return;

    // true = Com
    // false = Sem
    item.customizations[optionKey] = isWith;
}


// ==========================================
// 13. DESENHAR CARRINHO
// ==========================================

function renderCart() {
    if (!cartItems) return;

    cartItems.replaceChildren();

    let total = 0;

    const quantityTotal = cart.length;
    const empty = cart.length === 0;

    // Carrinho vazio.
    if (empty) {
        const emptyMessage = document.createElement("p");

        emptyMessage.className = "empty";
        emptyMessage.textContent = getCartText("empty");

        cartItems.appendChild(emptyMessage);
    }

    // Mostrar formulário somente com produtos.
    if (cartFoot) cartFoot.hidden = empty;

    if (checkoutButton) checkoutButton.disabled = empty;
    if (clearButton) clearButton.disabled = empty;

    // Cada unidade é desenhada separadamente.
    cart.forEach((item, index) => {
        const product = products[item.id];

        if (!product) return;

        total += product.price;

        const line = document.createElement("div");

        line.className = "line cart-unit";

        // Imagem.
        const img = document.createElement("img");

        img.src = product.image;
        img.alt = getProductName(item.id);
        img.loading = "lazy";

        // Informações.
        const details = document.createElement("div");

        details.className = "cart-unit-details";

        const name = document.createElement("strong");

        name.className = "cart-unit-name";
        name.textContent = getProductName(item.id);

        const unitPrice = document.createElement("small");

        unitPrice.className = "unit-label";

        unitPrice.textContent =
            `${getCartText("unit")} ${index + 1} · ${money(product.price)}`;

        // Caixa de personalização.
        const customBox = document.createElement("div");

        customBox.className = "unit-customizations";

        const customTitle = document.createElement("span");

        customTitle.className = "unit-custom-title";
        customTitle.textContent = getCartText("customize");

        customBox.appendChild(customTitle);

        // Criar as opções de cada ingrediente.
        customizationOptions.forEach(option => {
            const group = document.createElement("div");

            group.className = "unit-custom-group";

            const ingredientName = document.createElement("strong");

            ingredientName.className = "unit-custom-heading";
            ingredientName.textContent = getIngredientName(option);

            const choices = document.createElement("div");

            choices.className = "unit-custom-choices";

            // Duas opções exclusivas: COM e SEM.
            [
                { value: true, label: getOptionLabel(option, true) },
                { value: false, label: getOptionLabel(option, false) }
            ].forEach(choice => {
                const label = document.createElement("label");

                label.className = "unit-custom-option";

                const radio = document.createElement("input");

                radio.type = "radio";

                // Nome exclusivo por unidade e ingrediente.
                radio.name =
                    `custom-${item.cartItemId}-${option.key}`;

                radio.value = choice.value ? "with" : "without";

                radio.checked =
                    item.customizations[option.key] === choice.value;

                radio.addEventListener("change", () => {
                    updateCustomization(
                        item.cartItemId,
                        option.key,
                        choice.value
                    );
                });

                const text = document.createElement("span");

                text.textContent = choice.label;

                label.append(radio, text);

                choices.appendChild(label);
            });

            group.append(
                ingredientName,
                choices
            );

            customBox.appendChild(group);
        });

        details.append(
            name,
            unitPrice,
            customBox
        );

        // Preço e botão de remoção.
        const actions = document.createElement("div");

        actions.className = "line-actions";

        const price = document.createElement("strong");

        price.textContent = money(product.price);

        const remove = document.createElement("button");

        remove.type = "button";
        remove.className = "trash";
        remove.textContent = "✕";

        remove.setAttribute(
            "aria-label",
            getCartText("remove")
        );

        remove.title = getCartText("remove");

        remove.addEventListener("click", () => {
            removeProduct(item.cartItemId);
        });

        actions.append(price, remove);

        line.append(
            img,
            details,
            actions
        );

        cartItems.appendChild(line);
    });

    // Atualizar quantidade e subtotal.
    if (cartCount) {
        cartCount.textContent = String(quantityTotal);
    }

    if (cartTotal) {
        cartTotal.textContent = money(total);
    }

    cartButton?.setAttribute(
        "aria-label",
        `${quantityTotal} ${
            currentLanguage === "en"
                ? "items"
                : currentLanguage === "es"
                    ? "productos"
                    : "produtos"
        }`
    );
}


// ==========================================
// 14. ENTREGA OU RETIRADA
// ==========================================

deliveryType?.addEventListener("change", () => {
    const isDelivery = deliveryType.value === "entrega";

    if (addressArea) {
        addressArea.hidden = !isDelivery;
    }

    if (deliveryStreet) {
        deliveryStreet.required = isDelivery;
    }

    if (deliveryNumber) {
        deliveryNumber.required = isDelivery;
    }

    if (deliveryComplement) {
        deliveryComplement.required = false;
    }

    // Limpar endereço quando escolher retirada.
    if (!isDelivery) {
        if (deliveryStreet) deliveryStreet.value = "";
        if (deliveryNumber) deliveryNumber.value = "";
        if (deliveryComplement) deliveryComplement.value = "";
    }
});


// ==========================================
// 15. LIMPAR CARRINHO
// ==========================================

clearButton?.addEventListener("click", () => {
    if (cart.length === 0) return;

    clearCart();

    showToast(
        currentLanguage === "en"
            ? "Cart cleared!"
            : currentLanguage === "es"
                ? "¡Carrito vaciado!"
                : "Carrinho limpo!"
    );
});


// ==========================================
// 16. FINALIZAR PEDIDO PELO WHATSAPP
// ==========================================

checkoutButton?.addEventListener("click", () => {
    if (cart.length === 0) {
        showToast("Adicione um produto antes de finalizar!");
        return;
    }

    const customerName = customerNameInput?.value.trim() || "";

    const type = deliveryType?.value || "";

    const street = deliveryStreet?.value.trim() || "";

    const number = deliveryNumber?.value.trim() || "";

    const complement = deliveryComplement?.value.trim() || "";

    const phone = attendant?.value || "";

    // Validar nome.
    if (!customerName) {
        showToast(
            currentLanguage === "en"
                ? "Enter your name!"
                : currentLanguage === "es"
                    ? "¡Ingresa tu nombre!"
                    : "Informe seu nome!"
        );

        customerNameInput?.focus();

        return;
    }

    // Validar endereço.
    if (type === "entrega" && (!street || !number)) {
        showToast(
            currentLanguage === "en"
                ? "Enter your street and number!"
                : currentLanguage === "es"
                    ? "Ingresa tu calle y número!"
                    : "Informe a rua e o número!"
        );

        return;
    }

    // Validar telefone.
    if (!/^\d{10,15}$/.test(phone)) {
        showToast("Número do atendente inválido.");

        return;
    }

    let total = 0;

    const message = [];

    message.push(
        currentLanguage === "en"
            ? "Hello! I found your website and would like to place an order:"
            : currentLanguage === "es"
                ? "¡Hola! Encontré su sitio web y me gustaría hacer un pedido:"
                : "Olá! Vim pelo site do Acarajé de Eniara e gostaria de fazer um pedido:"
    );

    message.push(`\n*${getCartText("customer")}:* ${customerName}`);

    message.push(`\n*${getCartText("order")}*`);

    message.push("--------------------");

    // Produtos e personalizações individuais.
    cart.forEach((item, index) => {
        const product = products[item.id];

        if (!product) return;

        total += product.price;

        message.push(
            `\n*${index + 1}. ${getProductName(item.id)}*`
        );

        message.push(money(product.price));

        message.push(`*${getCartText("customization")}:*`);

        // Enviar TODOS os ingredientes e suas escolhas.
        customizationOptions.forEach(option => {
            const isWith =
                item.customizations[option.key] === true;

            message.push(
                `• ${getOptionLabel(option, isWith)}`
            );
        });
    });

    // Total.
    message.push("\n--------------------");

    message.push(
        `*${getCartText("total")}: ${money(total)}*`
    );

    // Entrega ou retirada.
    message.push(`\n*${getCartText("delivery")}:*`);

    if (type === "entrega") {
        message.push(getCartText("deliveryType"));

        message.push(`\n*${getCartText("deliveryAddress")}:*`);

        message.push(`${getCartText("street")}: ${street}`);

        message.push(`${getCartText("number")}: ${number}`);

        if (complement) {
            message.push(
                `${getCartText("complement")}: ${complement}`
            );
        }
    } else {
        message.push(getCartText("pickup"));
    }

    message.push(`\n${getCartText("confirmation")}`);

    const whatsappURL =
        "https://wa.me/" +
        phone +
        "?text=" +
        encodeURIComponent(message.join("\n"));

    const whatsappWindow = window.open(
        whatsappURL,
        "_blank",
        "noopener,noreferrer"
    );

    if (!whatsappWindow) {
        window.location.href = whatsappURL;
    }
});


// ==========================================
// 17. MENU PARA CELULAR
// ==========================================

const burger = $(".burger");
const menu = $("#menu");

burger?.addEventListener("click", () => {
    if (!menu) return;

    const isOpen = menu.classList.toggle("open");

    burger.setAttribute(
        "aria-expanded",
        String(isOpen)
    );
});

menu?.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        menu.classList.remove("open");

        burger?.setAttribute(
            "aria-expanded",
            "false"
        );
    });
});


// ==========================================
// 18. ATUALIZAR CARRINHO AO TROCAR IDIOMA
// ==========================================

const languageObserver = new MutationObserver(() => {
    currentLanguage = detectLanguage();

    renderCart();
});

languageObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["lang"]
});

currentLanguage = detectLanguage();


// ==========================================
// 19. ANIMAÇÃO AO ROLAR
// ==========================================

if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("in");

                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12
    });

    document.querySelectorAll(".rv").forEach(element => {
        observer.observe(element);
    });

} else {
    document.querySelectorAll(".rv").forEach(element => {
        element.classList.add("in");
    });
}


// ==========================================
// 20. INICIALIZAÇÃO
// ==========================================

renderCart();
