// ARK Fishing Website JavaScript

document.addEventListener('DOMContentLoaded', function() {
    initGallery();
    initTabs();
    initProductOptions();
    initQuantitySelector();
    initAddToCart();
    initProductCards();
    initHeaderScroll();
});

// Product Gallery
function initGallery() {
    const thumbs = document.querySelectorAll('.gallery-thumb');
    const mainImg = document.getElementById('mainProductImage');

    if (!thumbs.length || !mainImg) return;

    thumbs.forEach(thumb => {
        thumb.addEventListener('click', function() {
            const newSrc = this.dataset.src;
            if (newSrc) {
                mainImg.style.opacity = '0.5';
                setTimeout(() => {
                    mainImg.src = newSrc;
                    mainImg.style.opacity = '1';
                }, 150);

                thumbs.forEach(t => t.classList.remove('active'));
                this.classList.add('active');
            }
        });
    });
}

// Tabs
function initTabs() {
    const tabBtns = document.querySelectorAll('.tab-nav-item');
    const tabPanels = document.querySelectorAll('.tab-content-panel');

    if (!tabBtns.length) return;

    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const targetId = this.dataset.tab;

            tabBtns.forEach(b => b.classList.remove('active'));
            tabPanels.forEach(p => p.classList.remove('active'));

            this.classList.add('active');
            const targetPanel = document.getElementById(targetId);
            if (targetPanel) {
                targetPanel.classList.add('active');
            }
        });
    });
}

// Product Options
function initProductOptions() {
    const optionBtns = document.querySelectorAll('.option-select-btn');
    const colorBtns = document.querySelectorAll('.color-option');

    optionBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const parent = this.closest('.option-buttons-group');
            if (parent) {
                parent.querySelectorAll('.option-select-btn').forEach(b => b.classList.remove('active'));
            }
            this.classList.add('active');
        });
    });

    colorBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            colorBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

// Quantity Selector
function initQuantitySelector() {
    // Old style quantity selector
    const qtyInputs = document.querySelectorAll('.qty-input-field');

    qtyInputs.forEach(input => {
        const minusBtn = input.parentElement.querySelector('.minus');
        const plusBtn = input.parentElement.querySelector('.plus');

        if (minusBtn) {
            minusBtn.addEventListener('click', function() {
                let value = parseInt(input.value) || 1;
                if (value > 1) {
                    input.value = value - 1;
                }
            });
        }

        if (plusBtn) {
            plusBtn.addEventListener('click', function() {
                let value = parseInt(input.value) || 1;
                let max = parseInt(input.max) || 10;
                if (value < max) {
                    input.value = value + 1;
                }
            });
        }

        input.addEventListener('change', function() {
            let value = parseInt(this.value) || 1;
            let max = parseInt(this.max) || 10;
            let min = parseInt(this.min) || 1;

            if (value < min) value = min;
            if (value > max) value = max;

            this.value = value;
        });
    });

    // New V2 style quantity selector (product detail page)
    const qtyInputsV2 = document.querySelectorAll('.qty-input-v2');

    qtyInputsV2.forEach(input => {
        const minusBtn = input.parentElement.querySelector('.minus');
        const plusBtn = input.parentElement.querySelector('.plus');

        if (minusBtn) {
            minusBtn.addEventListener('click', function() {
                let value = parseInt(input.value) || 1;
                if (value > 1) {
                    input.value = value - 1;
                }
            });
        }

        if (plusBtn) {
            plusBtn.addEventListener('click', function() {
                let value = parseInt(input.value) || 1;
                let max = parseInt(input.max) || 10;
                if (value < max) {
                    input.value = value + 1;
                }
            });
        }

        input.addEventListener('change', function() {
            let value = parseInt(this.value) || 1;
            let max = parseInt(this.max) || 10;
            let min = parseInt(this.min) || 1;

            if (value < min) value = min;
            if (value > max) value = max;

            this.value = value;
        });
    });
}

// Add to Cart
function initAddToCart() {
    const addToCartBtn = document.querySelector('.add-to-cart-btn');
    const buyNowBtn = document.querySelector('.btn-buy-now');
    const cartBadge = document.querySelector('.cart-badge');

    if (addToCartBtn) {
        addToCartBtn.addEventListener('click', function() {
            const qty = document.querySelector('.qty-input-field')?.value || 1;

            this.innerHTML = `
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M20 6L9 17l-5-5"></path>
                </svg>
                Added!
            `;
            this.style.background = '#4caf50';
            this.style.borderColor = '#4caf50';

            if (cartBadge) {
                let count = parseInt(cartBadge.textContent) || 0;
                cartBadge.textContent = count + parseInt(qty);
                cartBadge.style.animation = 'pulse 0.3s ease';
                setTimeout(() => {
                    cartBadge.style.animation = '';
                }, 300);
            }

            setTimeout(() => {
                this.innerHTML = `
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M6 6h15l-1.5 9h-12z"></path>
                        <circle cx="9" cy="20" r="1"></circle>
                        <circle cx="18" cy="20" r="1"></circle>
                        <path d="M6 6 5 3H2"></path>
                    </svg>
                    Add to Cart
                `;
                this.style.background = '';
                this.style.borderColor = '';
            }, 2000);
        });
    }

    if (buyNowBtn) {
        buyNowBtn.addEventListener('click', function() {
            alert('Proceeding to checkout...');
        });
    }
}

// Product Cards Click Navigation
function initProductCards() {
    const productItems = document.querySelectorAll('.product-item');
    const promoItems = document.querySelectorAll('.promo-item');
    const categoryBoxes = document.querySelectorAll('.category-box');
    const selectionItems = document.querySelectorAll('.selection-option-item');

    productItems.forEach(item => {
        item.addEventListener('click', function() {
            window.location.href = 'product.html';
        });
        item.style.cursor = 'pointer';
    });

    promoItems.forEach(item => {
        item.addEventListener('click', function(e) {
            // 如果正在动画中，也允许点击跳转
            window.location.href = 'product.html';
        });
        item.style.cursor = 'pointer';
    });

    categoryBoxes.forEach(box => {
        box.addEventListener('click', function(e) {
            if (!e.target.closest('.category-btn')) {
                window.location.href = 'product.html';
            }
        });
        box.style.cursor = 'pointer';
    });

    selectionItems.forEach(item => {
        item.addEventListener('click', function() {
            window.location.reload();
        });
        item.style.cursor = 'pointer';
    });
}

// Header Scroll Effect
function initHeaderScroll() {
    const header = document.querySelector('.main-header');
    
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 50) {
            header.style.boxShadow = '0 2px 20px rgba(0,0,0,0.1)';
        } else {
            header.style.boxShadow = 'none';
        }
    });
}

// Email Signup
const emailSignupForms = document.querySelectorAll('.email-signup');
emailSignupForms.forEach(form => {
    const input = form.querySelector('input[type="email"]');
    const button = form.querySelector('button');

    if (button) {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            if (input && input.value) {
                button.textContent = '✓';
                button.style.background = '#4caf50';
                input.value = '';

                setTimeout(() => {
                    button.textContent = '→';
                    button.style.background = '';
                }, 3000);
            }
        });
    }
});

// CSS Animation Keyframes
const styleSheet = document.createElement('style');
styleSheet.textContent = `
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.2); }
        100% { transform: scale(1); }
    }
`;
document.head.appendChild(styleSheet);

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;

        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            e.preventDefault();
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Lazy Load Images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// Shopify binding for product section
document.addEventListener('DOMContentLoaded', function() {
    const formRoot = document.querySelector('[data-ark-product-form]');
    if (!formRoot) return;

    const qtyInput = formRoot.querySelector('[data-ark-qty]');
    const minusBtn = formRoot.querySelector('[data-ark-qty-minus]');
    const plusBtn = formRoot.querySelector('[data-ark-qty-plus]');
    const addBtn = formRoot.querySelector('[data-ark-add]');
    const buyBtn = formRoot.querySelector('[data-ark-buy]');
    const variantSelect = formRoot.querySelector('[data-ark-variant-select]');
    const priceNode = document.querySelector('[data-ark-price]');

    if (minusBtn && qtyInput) {
        minusBtn.addEventListener('click', function() {
            qtyInput.value = Math.max(1, parseInt(qtyInput.value || '1', 10) - 1);
        });
    }
    if (plusBtn && qtyInput) {
        plusBtn.addEventListener('click', function() {
            qtyInput.value = Math.max(1, parseInt(qtyInput.value || '1', 10) + 1);
        });
    }
    if (variantSelect && priceNode) {
        variantSelect.addEventListener('change', function() {
            const selected = variantSelect.options[variantSelect.selectedIndex];
            if (selected && selected.dataset.price) {
                priceNode.textContent = selected.dataset.price;
            }
        });
    }

    async function addToCart() {
        const id = variantSelect ? variantSelect.value : '';
        const quantity = qtyInput ? parseInt(qtyInput.value || '1', 10) : 1;
        if (!id) return false;
        const res = await fetch('/cart/add.js', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id, quantity })
        });
        return res.ok;
    }

    if (addBtn) {
        addBtn.addEventListener('click', async function() {
            const ok = await addToCart();
            this.textContent = ok ? 'ADDED' : 'FAILED';
            setTimeout(() => { this.textContent = 'ADD TO CART'; }, 1200);
        });
    }
    if (buyBtn) {
        buyBtn.addEventListener('click', async function() {
            const ok = await addToCart();
            if (ok) window.location.href = '/checkout';
        });
    }

    const tabBtns = document.querySelectorAll('[data-ark-tab-btn]');
    const tabPanels = document.querySelectorAll('[data-ark-tab-panel]');
    tabBtns.forEach(function(btn) {
        btn.addEventListener('click', function() {
            const key = btn.getAttribute('data-ark-tab-btn');
            tabBtns.forEach(item => item.classList.remove('active'));
            tabPanels.forEach(item => item.classList.remove('active'));
            btn.classList.add('active');
            const panel = document.querySelector('[data-ark-tab-panel="' + key + '"]');
            if (panel) panel.classList.add('active');
        });
    });
});
