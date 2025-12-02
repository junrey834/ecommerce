
        // Product data
        const products = [
            {
                id: 1,
                name: "Premium Laptop Pro",
                price: 1299.99,
                originalPrice: 1499.99,
                image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                category: "Laptops",
                rating: 4.8,
                description: "Powerful laptop with 16GB RAM, 1TB SSD, and 15-inch retina display.",
                badge: "Sale"
            },
            {
                id: 2,
                name: "Wireless Bluetooth Headphones",
                price: 199.99,
                originalPrice: 249.99,
                image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w-800&q=80",
                category: "Audio",
                rating: 4.6,
                description: "Noise-cancelling headphones with 30-hour battery life.",
                badge: "Popular"
            },
            {
                id: 3,
                name: "Smartphone X Pro",
                price: 899.99,
                originalPrice: 999.99,
                image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                category: "Phones",
                rating: 4.9,
                description: "Latest smartphone with triple camera and 5G connectivity.",
                badge: "New"
            },
            {
                id: 4,
                name: "Smart Watch Series 5",
                price: 299.99,
                originalPrice: 349.99,
                image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                category: "Wearables",
                rating: 4.5,
                description: "Fitness tracker with heart rate monitor and GPS.",
                badge: "Sale"
            },
            {
                id: 5,
                name: "Tablet Plus",
                price: 499.99,
                originalPrice: 599.99,
                image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                category: "Tablets",
                rating: 4.7,
                description: "10-inch tablet with stylus support and 128GB storage.",
                badge: null
            },
            {
                id: 6,
                name: "Gaming Console X",
                price: 399.99,
                originalPrice: 499.99,
                image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                category: "Gaming",
                rating: 4.8,
                description: "Next-gen gaming console with 1TB storage and 4K support.",
                badge: "Hot"
            },
           {
                id: 7,
                name: "Wireless Earbuds",
                price: 149.99,
                originalPrice: 199.99,
                image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                category: "Audio",
                rating: 4.4,
                description: "True wireless earbuds with charging case.",
                badge: null
            },
            {
                id: 8,
                name: "Ultra HD Monitor",
                price: 349.99,
                originalPrice: 429.99,
                image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                category: "Monitors",
                rating: 4.7,
                description: "27-inch 4K monitor with HDR and 144Hz refresh rate.",
                badge: "Sale"
            }
        ];

        // Shopping cart data
        let cart = [];

        // DOM elements
        const productList = document.getElementById('product-list');
        const cartSidebar = document.getElementById('cartSidebar');
        const cartOverlay = document.getElementById('cartOverlay');
        const cartToggle = document.getElementById('cartToggle');
        const closeCart = document.getElementById('closeCart');
        const cartItems = document.getElementById('cartItems');
        const cartCount = document.getElementById('cartCount');
        const cartSummary = document.getElementById('cartSummary');
        const cartSubtotal = document.getElementById('cartSubtotal');
        const cartShipping = document.getElementById('cartShipping');
        const cartTax = document.getElementById('cartTax');
        const cartTotal = document.getElementById('cartTotal');
        const checkoutBtn = document.getElementById('checkoutBtn');
        const continueShopping = document.getElementById('continueShopping');

        // Initialize the page
        document.addEventListener('DOMContentLoaded', function () {
            renderProducts();
            updateCartCount();

            // Event listeners
            cartToggle.addEventListener('click', openCart);
            closeCart.addEventListener('click', closeCartSidebar);
            cartOverlay.addEventListener('click', closeCartSidebar);
            checkoutBtn.addEventListener('click', checkout);
            continueShopping.addEventListener('click', closeCartSidebar);

            // Smooth scrolling for anchor links
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', function (e) {
                    e.preventDefault();

                    const targetId = this.getAttribute('href');
                    if (targetId === '#') return;

                    const targetElement = document.querySelector(targetId);
                    if (targetElement) {
                        window.scrollTo({
                            top: targetElement.offsetTop - 80,
                            behavior: 'smooth'
                        });
                    }
                });
            });
        });

        // Render products to the page
        function renderProducts() {
            productList.innerHTML = '';

            products.forEach(product => {
                const productCard = document.createElement('div');
                productCard.className = 'col-md-6 col-lg-3';
                productCard.innerHTML = `
                    <div class="card product-card">
                        <div class="position-relative">
                            <img src="${product.image}" class="card-img-top product-img" alt="${product.name}">
                            ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
                        </div>
                        <div class="card-body d-flex flex-column">
                            <h5 class="product-title">${product.name}</h5>
                            <div class="product-rating">
                                ${getRatingStars(product.rating)}
                                <span class="text-muted ms-2">${product.rating}</span>
                            </div>
                            <p class="card-text text-muted flex-grow-1">${product.description}</p>
                            <div class="d-flex justify-content-between align-items-center mt-3">
                                <div>
                                    <span class="product-price">$${product.price.toFixed(2)}</span>
                                    ${product.originalPrice ? `<del class="ms-2">$${product.originalPrice.toFixed(2)}</del>` : ''}
                                </div>
                            </div>
                            <button class="cart-btn mt-3" onclick="addToCart(${product.id})">
                                <i class="fas fa-cart-plus"></i> Add to Cart
                            </button>
                        </div>
                    </div>
                `;
                productList.appendChild(productCard);
            });
        }

        // Generate rating stars
        function getRatingStars(rating) {
            let stars = '';
            const fullStars = Math.floor(rating);
            const hasHalfStar = rating % 1 >= 0.5;

            for (let i = 0; i < fullStars; i++) {
                stars += '<i class="fas fa-star"></i>';
            }

            if (hasHalfStar) {
                stars += '<i class="fas fa-star-half-alt"></i>';
            }

            const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
            for (let i = 0; i < emptyStars; i++) {
                stars += '<i class="far fa-star"></i>';
            }

            return stars;
        }

        // Add item to cart
        function addToCart(productId) {
            const product = products.find(p => p.id === productId);
            if (!product) return;

            // Check if product is already in cart
            const existingItem = cart.find(item => item.id === productId);

            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    image: product.image,
                    quantity: 1
                });
            }

            updateCartCount();
            updateCartDisplay();

            // Show confirmation
            showNotification(`${product.name} added to cart!`);
        }

        // Remove item from cart
        function removeFromCart(productId) {
            cart = cart.filter(item => item.id !== productId);
            updateCartCount();
            updateCartDisplay();
        }

        // Update item quantity in cart
        function updateQuantity(productId, newQuantity) {
            if (newQuantity < 1) {
                removeFromCart(productId);
                return;
            }

            const cartItem = cart.find(item => item.id === productId);
            if (cartItem) {
                cartItem.quantity = newQuantity;
                updateCartCount();
                updateCartDisplay();
            }
        }

        // Update cart count in navbar
        function updateCartCount() {
            const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
            cartCount.textContent = totalItems;
        }

        // Update cart sidebar display
        function updateCartDisplay() {
            cartItems.innerHTML = '';

            if (cart.length === 0) {
                cartItems.innerHTML = `
                    <div class="text-center py-5">
                        <i class="fas fa-shopping-cart fa-3x text-muted mb-3"></i>
                        <p class="text-muted">Your cart is empty</p>
                    </div>
                `;
                cartSummary.classList.add('d-none');
                return;
            }

            // Show cart summary
            cartSummary.classList.remove('d-none');

            // Calculate totals
            let subtotal = 0;

            cart.forEach(item => {
                subtotal += item.price * item.quantity;

                const cartItemElement = document.createElement('div');
                cartItemElement.className = 'cart-item';
                cartItemElement.innerHTML = `
                    <div class="d-flex">
                        <img src="${item.image}" class="cart-item-img me-3" alt="${item.name}">
                        <div class="flex-grow-1">
                            <h6 class="mb-1">${item.name}</h6>
                            <p class="text-muted mb-2">$${item.price.toFixed(2)}</p>
                            <div class="d-flex justify-content-between align-items-center">
                                <div class="quantity-control">
                                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, ${item.quantity - 1})">
                                        <i class="fas fa-minus"></i>
                                    </button>
                                    <input type="text" class="quantity-input" value="${item.quantity}" readonly>
                                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, ${item.quantity + 1})">
                                        <i class="fas fa-plus"></i>
                                    </button>
                                </div>
                                <div class="d-flex align-items-center">
                                    <span class="fw-bold me-3">$${(item.price * item.quantity).toFixed(2)}</span>
                                    <button class="remove-item" onclick="removeFromCart(${item.id})">
                                        <i class="fas fa-trash"></i>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                `;
                cartItems.appendChild(cartItemElement);
            });

            // Calculate shipping and tax
            const shipping = subtotal > 50 || subtotal === 0 ? 0 : 5.99;
            const tax = subtotal * 0.08; // 8% tax
            const total = subtotal + shipping + tax;

            // Update summary values
            cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;
            cartShipping.textContent = shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`;
            cartTax.textContent = `$${tax.toFixed(2)}`;
            cartTotal.textContent = `$${total.toFixed(2)}`;
        }

        // Open cart sidebar
        function openCart() {
            cartSidebar.classList.add('active');
            cartOverlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        }

        // Close cart sidebar
        function closeCartSidebar() {
            cartSidebar.classList.remove('active');
            cartOverlay.classList.remove('active');
            document.body.style.overflow = 'auto';
        }

        // Checkout function
        function checkout() {
            if (cart.length === 0) {
                alert('Your cart is empty!');
                return;
            }

            const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            alert(`Thank you for your order! Total: $${total.toFixed(2)}\n\nThis is a demo site. No actual purchase will be made.`);

            // Clear cart after checkout
            cart = [];
            updateCartCount();
            updateCartDisplay();
            closeCartSidebar();
        }

        // Show notification
        function showNotification(message) {
            // Create notification element
            const notification = document.createElement('div');
            notification.className = 'alert alert-success position-fixed';
            notification.style.cssText = 'top: 20px; right: 20px; z-index: 1100; min-width: 300px;';
            notification.textContent = message;

            // Add to page
            document.body.appendChild(notification);

            // Remove after 3 seconds
            setTimeout(() => {
                notification.remove();
            }, 3000);
        }

        // Make functions available globally
        window.addToCart = addToCart;
        window.removeFromCart = removeFromCart;
        window.updateQuantity = updateQuantity;
    