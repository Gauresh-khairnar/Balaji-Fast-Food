/* ==========================================================================
   Balaji Fast Food - Dynamic Menu Processing Database & Logic
   ========================================================================== */

const MENU_ITEMS = [
    // 1. Garlic Bread
    {
        id: "gb1",
        name: "Plain Garlic Bread",
        category: "garlic-bread",
        price: 80,
        desc: "Toasted French bread slices rubbed with garlic, butter, and fine herbs.",
        image: "https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?w=500&auto=format&fit=crop&q=80",
        spicy: 0,
        recommended: false
    },
    {
        id: "gb2",
        name: "Cheese Garlic Bread",
        category: "garlic-bread",
        price: 110,
        desc: "Classic garlic bread topped with a generous layer of melted mozzarella cheese.",
        image: "https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?w=500&auto=format&fit=crop&q=80",
        spicy: 0,
        recommended: true
    },
    {
        id: "gb3",
        name: "Cheese Chilli Garlic Bread",
        category: "garlic-bread",
        price: 120,
        desc: "Topped with melted cheese, hot green chillies, and aromatic Italian herbs.",
        image: "https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?w=500&auto=format&fit=crop&q=80",
        spicy: 2,
        recommended: false
    },
    {
        id: "gb4",
        name: "Supreme Garlic Bread",
        category: "garlic-bread",
        price: 140,
        desc: "Garlic bread loaded with sweet corn, olives, jalapenos, and premium cheese.",
        image: "https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?w=500&auto=format&fit=crop&q=80",
        spicy: 1,
        recommended: false
    },

    // 2. Pizza
    {
        id: "pz1",
        name: "Classic Margherita Pizza",
        category: "pizza",
        price: 130,
        desc: "Simple yet delicious with single cheese topping, fresh tomato sauce, and basil.",
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&auto=format&fit=crop&q=80",
        spicy: 0,
        recommended: false
    },
    {
        id: "pz2",
        name: "Double Cheese Margherita",
        category: "pizza",
        price: 160,
        desc: "An extra thick layer of mozzarella cheese on a crispy hand-tossed base.",
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&auto=format&fit=crop&q=80",
        spicy: 0,
        recommended: true
    },
    {
        id: "pz3",
        name: "Country Feast Pizza",
        category: "pizza",
        price: 180,
        desc: "Loaded with fresh crunchy onions, green capsicum, and juicy red tomatoes.",
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&auto=format&fit=crop&q=80",
        spicy: 0,
        recommended: false
    },
    {
        id: "pz4",
        name: "Spicy Triple Tango",
        category: "pizza",
        price: 190,
        desc: "Fiery combination of red paprika, jalapenos, onions, and hot green chillies.",
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&auto=format&fit=crop&q=80",
        spicy: 3,
        recommended: false
    },
    {
        id: "pz5",
        name: "Paneer Tikka Pizza",
        category: "pizza",
        price: 210,
        desc: "Tandoori paneer cubes, red onions, capsicum, coriander, and tandoori mayo sauce.",
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&auto=format&fit=crop&q=80",
        spicy: 1,
        recommended: true
    },
    {
        id: "pz6",
        name: "Balaji Special Pizza",
        category: "pizza",
        price: 240,
        desc: "Signature pizza with all veggies, extra paneer, sweet corn, olives, and cheese burst.",
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&auto=format&fit=crop&q=80",
        spicy: 1,
        recommended: true
    },

    // 3. Sandwich
    {
        id: "sd1",
        name: "Veg Cheese Sandwich",
        category: "sandwich",
        price: 80,
        desc: "Cold sandwich with cucumber, tomato, potato, onion slices, green chutney, and cheese.",
        image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500&auto=format&fit=crop&q=80",
        spicy: 0,
        recommended: false
    },
    {
        id: "sd2",
        name: "Veg Cheese Grill Sandwich",
        category: "sandwich",
        price: 110,
        desc: "Grilled sandwich stuffed with seasoned mashed potatoes, fresh veggies, and rich cheese.",
        image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500&auto=format&fit=crop&q=80",
        spicy: 1,
        recommended: true
    },
    {
        id: "sd3",
        name: "Chocolate Cheese Toast",
        category: "sandwich",
        price: 90,
        desc: "Decadent sandwich layered with chocolate spread and melted mozzarella cheese, toasted to crisp.",
        image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500&auto=format&fit=crop&q=80",
        spicy: 0,
        recommended: false
    },
    {
        id: "sd4",
        name: "Balaji Special Grill Sandwich",
        category: "sandwich",
        price: 150,
        desc: "Three-layered jumbo grilled sandwich loaded with assorted veggies, paneer tikka, double cheese, and custom sauces.",
        image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500&auto=format&fit=crop&q=80",
        spicy: 1,
        recommended: true
    },

    // 4. Fries
    {
        id: "fr1",
        name: "Classic Salted Fries",
        category: "fries",
        price: 70,
        desc: "Crispy, golden potato fingers seasoned with sea salt.",
        image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500&auto=format&fit=crop&q=80",
        spicy: 0,
        recommended: false
    },
    {
        id: "fr2",
        name: "Peri Peri Fries",
        category: "fries",
        price: 90,
        desc: "Golden French fries tossed in hot and spicy African peri peri spice mix.",
        image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500&auto=format&fit=crop&q=80",
        spicy: 2,
        recommended: true
    },
    {
        id: "fr3",
        name: "Cheese Loaded Fries",
        category: "fries",
        price: 120,
        desc: "Crispy fries smothered in delicious warm cheddar cheese sauce and herbs.",
        image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500&auto=format&fit=crop&q=80",
        spicy: 0,
        recommended: true
    },

    // 5. Dosa
    {
        id: "ds1",
        name: "Sada Dosa",
        category: "dosa",
        price: 50,
        desc: "Crispy, thin paper-like crepe made of fermented rice-lentil batter. Served with chutney and sambar.",
        image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=500&auto=format&fit=crop&q=80",
        spicy: 0,
        recommended: false
    },
    {
        id: "ds2",
        name: "Masala Dosa",
        category: "dosa",
        price: 70,
        desc: "Golden crispy dosa stuffed with spiced potato and onion mash. Served with hot sambar.",
        image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=500&auto=format&fit=crop&q=80",
        spicy: 0,
        recommended: true
    },
    {
        id: "ds3",
        name: "Butter Masala Dosa",
        category: "dosa",
        price: 85,
        desc: "Crispy dosa prepared with pure butter, filled with delicious potato masala.",
        image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=500&auto=format&fit=crop&q=80",
        spicy: 0,
        recommended: false
    },
    {
        id: "ds4",
        name: "Mysore Masala Dosa",
        category: "dosa",
        price: 90,
        desc: "Smeared with spicy red Mysore chutney and filled with delicious potato bhaji.",
        image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=500&auto=format&fit=crop&q=80",
        spicy: 2,
        recommended: true
    },

    // 6. Chinese Dosa
    {
        id: "cd1",
        name: "Schezwan Masala Dosa",
        category: "chinese-dosa",
        price: 90,
        desc: "Crispy dosa coated with spicy Schezwan sauce and filled with potato masala.",
        image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=500&auto=format&fit=crop&q=80",
        spicy: 2,
        recommended: false
    },
    {
        id: "cd2",
        name: "Spring Dosa",
        category: "chinese-dosa",
        price: 100,
        desc: "Stuffed with stir-fried Chinese vegetables, spring onions, Schezwan sauce, and sliced.",
        image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=500&auto=format&fit=crop&q=80",
        spicy: 1,
        recommended: true
    },
    {
        id: "cd3",
        name: "Chinese Bhel Dosa",
        category: "chinese-dosa",
        price: 110,
        desc: "A unique fusion dosa loaded with crispy noodles, vegetables, and spicy sauces.",
        image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=500&auto=format&fit=crop&q=80",
        spicy: 2,
        recommended: false
    },
    {
        id: "cd4",
        name: "Manchurian Dosa",
        category: "chinese-dosa",
        price: 130,
        desc: "Crispy dosa filled with dry Manchurian balls, cabbage, spring onion, and Schezwan sauce.",
        image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=500&auto=format&fit=crop&q=80",
        spicy: 2,
        recommended: true
    },

    // 7. Special Dosa
    {
        id: "sdosa1",
        name: "Balaji Special Masala Dosa",
        category: "special-dosa",
        price: 140,
        desc: "Our chef's signature dosa loaded with special potato mash, paneer tikka, cheese, and special dry fruit garnish.",
        image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=500&auto=format&fit=crop&q=80",
        spicy: 1,
        recommended: true
    },
    {
        id: "sdosa2",
        name: "Jini Dosa",
        category: "special-dosa",
        price: 130,
        desc: "Popular Mumbai street dosa rolled with spicy tomato paste, cheese, onions, capsicum, and coriander.",
        image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=500&auto=format&fit=crop&q=80",
        spicy: 1,
        recommended: true
    },
    {
        id: "sdosa3",
        name: "Dilkhush Dosa",
        category: "special-dosa",
        price: 140,
        desc: "Stuffed with sweet corn, paneer, cashew nuts, cheese, and medium-spicy signature gravy.",
        image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=500&auto=format&fit=crop&q=80",
        spicy: 1,
        recommended: false
    },
    {
        id: "sdosa4",
        name: "Pizza Dosa",
        category: "special-dosa",
        price: 160,
        desc: "An ultimate fusion: thin crispy dosa base topped with pizza sauce, capsicum, onion, sweet corn, and loaded cheese.",
        image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=500&auto=format&fit=crop&q=80",
        spicy: 0,
        recommended: true
    },

    // 8. Rice
    {
        id: "rc1",
        name: "Veg Fried Rice",
        category: "rice",
        price: 100,
        desc: "Aromatic basmati rice stir-fried with finely chopped seasonal vegetables and light soy sauce.",
        image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=500&auto=format&fit=crop&q=80",
        spicy: 0,
        recommended: false
    },
    {
        id: "rc2",
        name: "Schezwan Fried Rice",
        category: "rice",
        price: 110,
        desc: "Spicy and vibrant fried rice tossed with hot Schezwan chili paste and spring onions.",
        image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=500&auto=format&fit=crop&q=80",
        spicy: 2,
        recommended: false
    },
    {
        id: "rc3",
        name: "Triple Schezwan Rice",
        category: "rice",
        price: 150,
        desc: "Combination of noodles and fried rice served with a spicy Manchurian gravy bowl and crispy fried noodles.",
        image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=500&auto=format&fit=crop&q=80",
        spicy: 2,
        recommended: true
    },

    // 9. Noodles
    {
        id: "nd1",
        name: "Veg Hakka Noodles",
        category: "noodles",
        price: 100,
        desc: "Classic boiled noodles tossed with stir-fried cabbage, carrot, capsicum, and soy sauce.",
        image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=500&auto=format&fit=crop&q=80",
        spicy: 0,
        recommended: false
    },
    {
        id: "nd2",
        name: "Schezwan Noodles",
        category: "noodles",
        price: 110,
        desc: "Stir-fried Hakka noodles tossed with spicy home-made Schezwan chili sauce.",
        image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=500&auto=format&fit=crop&q=80",
        spicy: 2,
        recommended: true
    },
    {
        id: "nd3",
        name: "Chilli Garlic Noodles",
        category: "noodles",
        price: 120,
        desc: "Flavored with burnt garlic, fiery red chillies, vinegar, and fresh spring onion greens.",
        image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=500&auto=format&fit=crop&q=80",
        spicy: 2,
        recommended: false
    },

    // 10. Starters
    {
        id: "st1",
        name: "Veg Manchurian Dry",
        category: "starters",
        price: 110,
        desc: "Deep-fried mixed vegetable balls tossed in sweet, sour, and spicy Manchurian sauce.",
        image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=500&auto=format&fit=crop&q=80",
        spicy: 1,
        recommended: true
    },
    {
        id: "st2",
        name: "Paneer Chilli Dry",
        category: "starters",
        price: 150,
        desc: "Batter-coated soft cottage cheese cubes tossed with capsicum, onion, green chillies, and soy sauce.",
        image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=500&auto=format&fit=crop&q=80",
        spicy: 2,
        recommended: true
    },
    {
        id: "st3",
        name: "Veg Crispy",
        category: "starters",
        price: 120,
        desc: "Crunchy batter-fried baby corn, cauliflower, carrots, and beans tossed in sweet chili sauce.",
        image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=500&auto=format&fit=crop&q=80",
        spicy: 1,
        recommended: false
    },

    // 11. Soup
    {
        id: "sp1",
        name: "Veg Manchow Soup",
        category: "soup",
        price: 80,
        desc: "A hot and spicy Chinese soup loaded with mixed veggies and served with crunchy fried noodles.",
        image: "https://images.unsplash.com/photo-1547592165-e1d17fed6006?w=500&auto=format&fit=crop&q=80",
        spicy: 2,
        recommended: true
    },
    {
        id: "sp2",
        name: "Hot & Sour Soup",
        category: "soup",
        price: 80,
        desc: "Thick Chinese soup packed with shredded mushrooms, tofu, vegetables, chili, and vinegar.",
        image: "https://images.unsplash.com/photo-1547592165-e1d17fed6006?w=500&auto=format&fit=crop&q=80",
        spicy: 2,
        recommended: false
    },
    {
        id: "sp3",
        name: "Sweet Corn Soup",
        category: "soup",
        price: 85,
        desc: "Comforting, creamy, and mildly sweet soup made with tender sweet corn kernels and vegetables.",
        image: "https://images.unsplash.com/photo-1547592165-e1d17fed6006?w=500&auto=format&fit=crop&q=80",
        spicy: 0,
        recommended: false
    },

    // 12. Pasta
    {
        id: "ps1",
        name: "Arrabiata Pasta (Red)",
        category: "pasta",
        price: 130,
        desc: "Penne pasta tossed in spicy Italian tomato sauce with garlic, red chili flakes, and olive oil.",
        image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=500&auto=format&fit=crop&q=80",
        spicy: 2,
        recommended: false
    },
    {
        id: "ps2",
        name: "Alfredo Pasta (White)",
        category: "pasta",
        price: 150,
        desc: "Rich, creamy, and buttery white sauce pasta loaded with fresh mushrooms and cheese.",
        image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=500&auto=format&fit=crop&q=80",
        spicy: 0,
        recommended: true
    },
    {
        id: "ps3",
        name: "Pink Sauce Pasta",
        category: "pasta",
        price: 160,
        desc: "A harmonious blend of red tomato sauce and white cream sauce with exotic vegetables.",
        image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=500&auto=format&fit=crop&q=80",
        spicy: 1,
        recommended: true
    }
];

// Active Category and Search Filter Logic
document.addEventListener("DOMContentLoaded", () => {
    const tabsContainer = document.getElementById("menu-tabs");
    const menuGrid = document.getElementById("menu-grid");
    const searchInput = document.getElementById("menu-search");
    
    // Only execute if we are on the menu page and these elements exist
    if (!menuGrid) return;

    let activeCategory = "all";
    let searchQuery = "";

    // Render Menu Items
    function renderMenu() {
        menuGrid.innerHTML = "";
        
        const filteredItems = MENU_ITEMS.filter(item => {
            const matchesCategory = (activeCategory === "all" || item.category === activeCategory);
            const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                                  item.desc.toLowerCase().includes(searchQuery.toLowerCase());
            return matchesCategory && matchesSearch;
        });

        if (filteredItems.length === 0) {
            menuGrid.innerHTML = `
                <div class="col-12 text-center py-5">
                    <i class="fas fa-search-minus text-muted mb-3" style="font-size: 50px;"></i>
                    <h4 class="text-white">No Items Found</h4>
                    <p class="text-muted">Try searching with a different term or check another category.</p>
                </div>
            `;
            return;
        }

        filteredItems.forEach(item => {
            const cardCol = document.createElement("div");
            cardCol.className = "col-lg-4 col-md-6 col-sm-12 animate-fade-in";
            
            // Build Spice Chilli Icons
            let spiceHtml = "";
            for (let i = 0; i < 3; i++) {
                if (i < item.spicy) {
                    spiceHtml += '<i class="fas fa-pepper-hot"></i>';
                } else {
                    spiceHtml += '<i class="fas fa-pepper-hot text-muted opacity-25"></i>';
                }
            }

            cardCol.innerHTML = `
                <div class="food-card">
                    ${item.recommended ? '<div class="food-card-badge">Chef Choice</div>' : ''}
                    <div class="food-card-img-wrapper">
                        <img src="${item.image}" alt="${item.name}" class="food-card-img" loading="lazy">
                    </div>
                    <div class="food-card-content">
                        <div class="food-card-header">
                            <h3 class="food-card-title">${item.name}</h3>
                            <span class="food-card-price">₹${item.price}</span>
                        </div>
                        <p class="food-card-desc">${item.desc}</p>
                        <div class="food-card-footer">
                            <div class="spice-indicator">
                                ${item.spicy > 0 ? spiceHtml : '<span class="text-muted" style="font-size: 11px;">Mild / Sweet</span>'}
                            </div>
                            <button class="btn btn-sm btn-outline-danger btn-order-item" data-name="${item.name}">
                                Order Now
                            </button>
                        </div>
                    </div>
                </div>
            `;
            menuGrid.appendChild(cardCol);
        });

        // Add event listeners to "Order Now" buttons to redirect to WhatsApp
        document.querySelectorAll(".btn-order-item").forEach(button => {
            button.addEventListener("click", (e) => {
                const itemName = e.target.getAttribute("data-name");
                const message = encodeURIComponent(`Hi Balaji Fast Food, I would like to order: ${itemName}. Please confirm.`);
                window.open(`https://wa.me/919920099200?text=${message}`, "_blank");
            });
        });
    }

    // Tab Filtering
    if (tabsContainer) {
        tabsContainer.querySelectorAll(".menu-tab-btn").forEach(button => {
            button.addEventListener("click", (e) => {
                // Remove active class
                tabsContainer.querySelectorAll(".menu-tab-btn").forEach(btn => btn.classList.remove("active"));
                
                // Add active class to clicked button
                button.classList.add("active");
                
                // Update active category
                activeCategory = button.getAttribute("data-category");
                
                // Render Menu with loading effect
                menuGrid.style.opacity = "0.3";
                setTimeout(() => {
                    renderMenu();
                    menuGrid.style.opacity = "1";
                }, 200);
            });
        });
    }

    // Search Filtering
    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            searchQuery = e.target.value;
            renderMenu();
        });
    }

    // Initial Render
    renderMenu();
});
