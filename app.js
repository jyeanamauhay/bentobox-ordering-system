// ============================================
      // MENU DATA CONFIGURATION
      // ============================================
      // Easy to modify: Just change the image URL, name, price, description, icon, or category
      // Image URL format: Use GitHub raw URL format like:
      // 'https://raw.githubusercontent.com/username/repo/refs/heads/main/image.jpg'
      // PRICES ARE IN PHILIPPINE PESO (₱)
      
      const menuItems = [
        // SUSHI ITEMS
        { 
          name: 'Salmon Nigiri', 
          category: 'sushi', 
          price: 450, 
          description: 'Fresh salmon over seasoned rice', 
          icon: '🍣',
          image: 'https://raw.githubusercontent.com/anashi-who/bento-box-ordering-system/refs/heads/main/salmon%20nigiri.png',
          alt: 'salmon nigiri'
        },
        { 
          name: 'Tuna Nigiri', 
          category: 'sushi', 
          price: 500, 
          description: 'Premium tuna over seasoned rice', 
          icon: '🍣',
          image: 'https://raw.githubusercontent.com/anashi-who/bento-box-ordering-system/refs/heads/main/tuna%20nigiri.png',
          alt: 'tuna nigiri'
        },
        { 
          name: 'Eel Nigiri', 
          category: 'sushi', 
          price: 550, 
          description: 'Grilled eel with sweet sauce', 
          icon: '🍣',
          image: 'https://raw.githubusercontent.com/anashi-who/bento-box-ordering-system/refs/heads/main/eel%20nigiri.png',
          alt: 'Eel Nigiri'
        },
        { 
          name: 'California Roll', 
          category: 'sushi', 
          price: 500, 
          description: 'Crab, avocado, and cucumber', 
          icon: '🍱',
          image: 'https://raw.githubusercontent.com/anashi-who/bento-box-ordering-system/refs/heads/main/california%20roll.png',
          alt: 'California Roll'
        },
        { 
          name: 'Spicy Tuna Roll', 
          category: 'sushi', 
          price: 600, 
          description: 'Spicy tuna with cucumber', 
          icon: '🌶️',
          image: 'https://raw.githubusercontent.com/anashi-who/bento-box-ordering-system/refs/heads/main/spicy%20tuna%20roll.png',
          alt: 'Spicy Tuna Roll'
        },
        { 
          name: 'Dragon Roll', 
          category: 'sushi', 
          price: 750, 
          description: 'Eel and avocado specialty roll', 
          icon: '🐉',
          image: 'https://raw.githubusercontent.com/anashi-who/bento-box-ordering-system/refs/heads/main/dragon%20roll.png',
          alt: 'Dragon Roll'
        },
        
        // RICE ITEMS
        { 
          name: 'Steamed Rice', 
          category: 'rice', 
          price: 25, 
          description: 'Perfectly cooked white rice', 
          icon: '🍚',
          image: 'https://raw.githubusercontent.com/anashi-who/bento-box-ordering-system/refs/heads/main/ricce3.png',
          alt: 'Steamed Rice'
        },
        { 
          name: 'Fried Rice', 
          category: 'rice', 
          price: 30, 
          description: 'Vegetable fried rice', 
          icon: '🍛',
          image: 'https://raw.githubusercontent.com/anashi-who/bento-box-ordering-system/refs/heads/main/ricce4.png ',
          alt: 'Fried Rice'
        },
        { 
          name: 'Brown Rice', 
          category: 'rice', 
          price: 75, 
          description: 'Healthy brown rice', 
          icon: '🌾',
          image: 'https://raw.githubusercontent.com/anashi-who/bento-box-ordering-system/refs/heads/main/ricce2.png',
          alt: 'Brown Rice'
        },
        { 
          name: 'Java Rice', 
          category: 'rice', 
          price: 20, 
          description: 'Seasoned Java Rice', 
          icon: '🍚',
          image: 'https://raw.githubusercontent.com/anashi-who/bento-box-ordering-system/refs/heads/main/ricce1.png',
          alt: 'Java Rice'
        },
        
        // PROTEIN ITEMS
        { 
          name: 'Teriyaki Chicken', 
          category: 'protein', 
          price: 650, 
          description: 'Grilled chicken with teriyaki glaze', 
          icon: '🍗',
          image: 'https://raw.githubusercontent.com/anashi-who/bento-box-ordering-system/refs/heads/main/chicken%20teriyaki.png',
          alt: 'Teriyaki Chicken'
        },
        { 
          name: 'Tempura Shrimp', 
          category: 'protein', 
          price: 600, 
          description: 'Crispy battered shrimp', 
          icon: '🍤',
          image: 'https://raw.githubusercontent.com/anashi-who/bento-box-ordering-system/refs/heads/main/tempura%20shrimp.png',
          alt: 'Tempura Shrimp'
        },
        { 
          name: 'Grilled Salmon', 
          category: 'protein', 
          price: 750, 
          description: 'Fresh grilled salmon fillet', 
          icon: '🐟',
          image: 'https://github.com/anashi-who/bento-box-ordering-system/blob/main/salmon.png?raw=true',
          alt: 'Grilled Salmon'
        },
        { 
          name: 'Beef Teriyaki', 
          category: 'protein', 
          price: 800, 
          description: 'Tender beef with teriyaki sauce', 
          icon: '🥩',
          image: 'https://raw.githubusercontent.com/anashi-who/bento-box-ordering-system/refs/heads/main/beef%20teriyaki.png',
          alt: 'Beef Teriyaki'
        },
        { 
          name: 'Tofu Steak', 
          category: 'protein', 
          price: 500, 
          description: 'Grilled tofu with soy glaze', 
          icon: '🧈',
          image: 'https://raw.githubusercontent.com/anashi-who/bento-box-ordering-system/refs/heads/main/tofu%20steak.png',
          alt: 'Tofu Steak'
        },
        { 
          name: 'Chicken Katsu', 
          category: 'protein', 
          price: 700, 
          description: 'Breaded chicken cutlet', 
          icon: '🍖',
          image: 'https://raw.githubusercontent.com/anashi-who/bento-box-ordering-system/refs/heads/main/chicken%20katsu.png  ',
          alt: 'Chicken Katsu'
        },
        
        // VEGETABLE ITEMS
        { 
          name: 'Edamame', 
          category: 'vegetables', 
          price: 250, 
          description: 'Steamed soybeans with sea salt', 
          icon: '🫘',
          image: 'https://raw.githubusercontent.com/anashi-who/bento-box-ordering-system/refs/heads/main/vegie%20(7).png',
          alt: 'Edamame'
        },
        { 
          name: 'Caesar Salad', 
          category: 'vegetables', 
          price: 300, 
          description: 'Fresh seaweed with sesame', 
          icon: '🥗',
          image: 'https://raw.githubusercontent.com/anashi-who/bento-box-ordering-system/refs/heads/main/vegie%20(3).png',
          alt: 'Caesar Salad'
        },
        { 
          name: 'Cucumber Salad', 
          category: 'vegetables', 
          price: 225, 
          description: 'Crisp cucumber with vinegar', 
          icon: '🥒',
          image: 'https://raw.githubusercontent.com/anashi-who/bento-box-ordering-system/refs/heads/main/vegie%20(2).png',
          alt: 'Cucumber Salad'
        },
        { 
          name: 'Mixed Vegetables', 
          category: 'vegetables', 
          price: 350, 
          description: 'Stir-fried seasonal vegetables', 
          icon: '🥦',
          image: 'https://raw.githubusercontent.com/anashi-who/bento-box-ordering-system/refs/heads/main/vegie%20(6).png',
          alt: 'Mixed Vegetables'
        },
        { 
          name: 'Pickled Radish', 
          category: 'vegetables', 
          price: 200, 
          description: 'Traditional pickled daikon', 
          icon: '🥕',
          image: 'http://raw.githubusercontent.com/anashi-who/bento-box-ordering-system/refs/heads/main/vegie%20(1).png',
          alt: 'Pickled Radish'
        },
        
        // DRINK ITEMS
        { 
          name: 'Matcha Milk', 
          category: 'drinks', 
          price: 150, 
          description: 'Hot or iced Japanese Matcha Milk', 
          icon: '🍵',
          image: 'https://raw.githubusercontent.com/anashi-who/bento-box-ordering-system/refs/heads/main/vegie%20(4).png',
          alt: 'Matcha Milk'
        },
        { 
          name: 'Strawberry Milk', 
          category: 'drinks', 
          price: 200, 
          description: 'Traditional Japanese soup', 
          icon: '🍜',
          image: 'https://raw.githubusercontent.com/anashi-who/bento-box-ordering-system/refs/heads/main/drink4.png',
          alt: 'Strawberry Milk'
        },
        { 
          name: 'Nutella DrinkSoda', 
          category: 'drinks', 
          price: 175, 
          description: 'Japanese marble soda', 
          icon: '🥤',
          image: 'https://raw.githubusercontent.com/anashi-who/bento-box-ordering-system/refs/heads/main/drink2.png',
          alt: 'Nutella DrinkSoda'
        },
        { 
          name: 'Taro Milk', 
          category: 'drinks', 
          price: 450, 
          description: 'Premium Japanese rice wine', 
          icon: '🍶',
          image: 'https://raw.githubusercontent.com/anashi-who/bento-box-ordering-system/refs/heads/main/drink1.png',
          alt: 'Taro Milk'
        },
        { 
          name: 'Mango Shake', 
          category: 'drinks', 
          price: 125, 
          description: 'Refreshing Mango Shake', 
          icon: '🧋',
          image: 'https://raw.githubusercontent.com/anashi-who/bento-box-ordering-system/refs/heads/main/drink3.png',
          alt: 'Mango Shake'
        },
        { 
          name: 'Wintermelon Milktealing Water', 
          category: 'drinks', 
          price: 150, 
          description: 'Carbonated mineral water', 
          icon: '💧',
          image: 'https://raw.githubusercontent.com/anashi-who/bento-box-ordering-system/refs/heads/main/drink5.png',
          alt: 'Wintermelon Milktealing Water'
        }
      ];

      // ============================================
      // DEFAULT IMAGE FALLBACK
      // ============================================
      // This image will be used if an item doesn't have an image specified
      const DEFAULT_ITEM_IMAGE = 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&h=300&fit=crop';

      // State management
      let cart = [];
      let bentoSlots = [null, null, null, null];
      let bentoExtras = [];
      let bentoBoxStyle = 'traditional';
      let currentSection = 'menu';
      let currentCategory = 'all';
      let currentUser = null; // Will be set after login
      let isLoggedIn = false;

      let orders = [
        { 
          id: 1234, 
          items: [
            { name: 'Salmon Nigiri', quantity: 2, price: 8.99 },
            { name: 'Teriyaki Chicken', quantity: 1, price: 12.99 },
            { name: 'Edamame', quantity: 1, price: 4.99 },
            { name: 'Green Tea', quantity: 1, price: 2.99 }
          ],
          total: 45.95,
          status: 'delivered',
          date: 'March 15, 2024',
          customer: 'John Doe',
          paymentMethod: 'Credit Card'
        },
        { 
          id: 1235, 
          items: [
            { name: 'California Roll', quantity: 3, price: 9.99 },
            { name: 'Tempura Shrimp', quantity: 2, price: 11.99 },
            { name: 'Miso Soup', quantity: 2, price: 3.99 }
          ],
          total: 53.95,
          status: 'preparing',
          date: 'March 18, 2024',
          customer: 'John Doe',
          paymentMethod: 'PayPal'
        },
        { 
          id: 1236, 
          items: [
            { name: 'Dragon Roll', quantity: 2, price: 14.99 },
            { name: 'Grilled Salmon', quantity: 1, price: 14.99 }
          ],
          total: 44.97,
          status: 'pending',
          date: 'March 19, 2024',
          customer: 'Jane Smith',
          paymentMethod: 'Credit Card'
        },
        { 
          id: 1237, 
          items: [
            { name: 'Dragon Roll', quantity: 2, price: 14.99 },
            { name: 'Miso Soup', quantity: 2, price: 3.99 }
          ],
          total: 37.96,
          status: 'delivered',
          date: 'July 10, 2023',
          customer: 'John Doe',
          paymentMethod: 'Credit Card'
        },
        { 
          id: 1238, 
          items: [
            { name: 'Teriyaki Chicken', quantity: 3, price: 12.99 },
            { name: 'Green Tea', quantity: 2, price: 2.99 }
          ],
          total: 44.95,
          status: 'delivered',
          date: 'December 2, 2022',
          customer: 'Jane Smith',
          paymentMethod: 'Cash'
        }
      ];
      let notifications = [
        { id: 1, message: 'Your order #1235 is being prepared', read: false },
        { id: 2, message: 'New menu items available!', read: false },
        { id: 3, message: 'Special discount on sushi today', read: false }
      ];
      let users = [
        { id: 1, name: 'John Doe', email: 'john@example.com', role: 'customer', status: 'active' },
        { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'customer', status: 'active' },
        { id: 3, name: 'Mike Johnson', email: 'mike@example.com', role: 'staff', status: 'active' },
        { id: 4, name: 'Sarah Williams', email: 'sarah@example.com', role: 'admin', status: 'active' }
      ];


      // Initialize
      document.addEventListener('DOMContentLoaded', () => {
        setupLogin();
        if (!isLoggedIn) {
          setAppVisibility(false);
        }
        loadCartFromStorage();
        renderMenuItems();
        updateCartDisplay();
        setupNavigation();
        setupCategoryFilters();
        setupBentoBuilder();
        setupBentoCustomization();
        setupMobileMenu();
        setupAdminModal();
        setupCheckout();
        setupSearch();
        setupNotifications();
        updateNotificationBadge();
        renderOrders();
        setupOrderFilters();
        renderAdminTables();
        setupAdminTabs();
        setupPaymentModal();
        setupRoleSwitch();
      });

      // Login System
      function setupLogin() {
        const loginModal = document.getElementById('login-modal');
        const customerLoginForm = document.getElementById('customer-login-form');
        const staffAdminLogin = document.getElementById('staff-admin-login');
        const showStaffLoginBtn = document.getElementById('show-staff-login');
        const backToCustomerBtn = document.getElementById('back-to-customer');
        const emailLoginForm = document.getElementById('email-login-form');
        
        // OAuth 2.0 Buttons
        const googleLoginBtn = document.getElementById('google-login-btn');
        const facebookLoginBtn = document.getElementById('facebook-login-btn');
        const githubLoginBtn = document.getElementById('github-login-btn');

        // Toggle between customer and staff/admin login
        showStaffLoginBtn.addEventListener('click', () => {
          customerLoginForm.classList.add('hidden');
          staffAdminLogin.classList.remove('hidden');
        });

        backToCustomerBtn.addEventListener('click', () => {
          staffAdminLogin.classList.add('hidden');
          customerLoginForm.classList.remove('hidden');
        });

        // OAuth 2.0 Login Handlers
        googleLoginBtn.addEventListener('click', () => {
          handleOAuthLogin('Google');
        });

        facebookLoginBtn.addEventListener('click', () => {
          handleOAuthLogin('Facebook');
        });

        githubLoginBtn.addEventListener('click', () => {
          handleOAuthLogin('GitHub');
        });

        // Email/Password Login
        emailLoginForm.addEventListener('submit', (e) => {
          e.preventDefault();
          const name = document.getElementById('customer-name').value;
          const email = document.getElementById('customer-email').value;
          const password = document.getElementById('customer-password').value;

          if (name && email && password) {
            loginUser('customer', name, email, 'Email');
          }
        });

        // Staff/Admin Role Selection
        const loginBtns = document.querySelectorAll('.login-role-btn');
        loginBtns.forEach(btn => {
          btn.addEventListener('click', () => {
            const role = btn.dataset.role;
            const name = btn.dataset.name;
            const email = btn.dataset.email;

            loginUser(role, name, email, 'Direct');
          });
        });
      }

      function handleOAuthLogin(provider) {
        // Show connecting message
        showToast(`Connecting to ${provider}...`);
        
        // In a real application, this would redirect to OAuth provider
        // For now, we'll prompt for user information
        setTimeout(() => {
          // Create a modal to get user info
          const modal = document.createElement('div');
          modal.className = 'fixed inset-0 bg-gray-900 bg-opacity-50 z-50 flex items-center justify-center p-4';
          modal.innerHTML = `
            <div class="bg-white rounded-lg max-w-md w-full p-6">
              <h3 class="font-display font-bold text-2xl text-gray-900 mb-4">
                Complete ${provider} Sign In
              </h3>
              <form id="oauth-info-form" class="space-y-4">
                <div>
                  <label class="block text-sm font-semibold text-gray-900 mb-2">Full Name</label>
                  <input
                    type="text"
                    id="oauth-name"
                    required
                    placeholder="Enter your full name"
                    class="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary text-gray-900 bg-white"
                  />
                </div>
                <div>
                  <label class="block text-sm font-semibold text-gray-900 mb-2">${provider} Email</label>
                  <input
                    type="email"
                    id="oauth-email"
                    required
                    placeholder="your.email@${provider.toLowerCase()}.com"
                    class="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary text-gray-900 bg-white"
                  />
                </div>
                <div class="flex gap-3 pt-4">
                  <button
                    type="button"
                    id="cancel-oauth"
                    class="flex-1 px-6 py-3 rounded-lg bg-gray-200 text-gray-900 font-normal hover:bg-gray-300 transition-smooth"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    class="flex-1 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-[hsl(13,75%,52%)] transition-smooth"
                  >
                    Continue
                  </button>
                </div>
              </form>
            </div>
          `;
          
          document.body.appendChild(modal);
          
          // Handle form submission
          document.getElementById('oauth-info-form').addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('oauth-name').value;
            const email = document.getElementById('oauth-email').value;
            
            modal.remove();
            loginUser('customer', name, email, provider);
          });
          
          // Handle cancel
          document.getElementById('cancel-oauth').addEventListener('click', () => {
            modal.remove();
            showToast('Sign in cancelled');
          });
          
          // Close on outside click
          modal.addEventListener('click', (e) => {
            if (e.target === modal) {
              modal.remove();
              showToast('Sign in cancelled');
            }
          });
        }, 500);
      }

      function setAppVisibility(visible) {
        const appElements = [
          document.getElementById('sidebar'),
          document.querySelector('main'),
          document.getElementById('mini-cart')
        ];

        appElements.forEach(el => {
          if (!el) return;
          el.classList.toggle('hidden', !visible);
        });
      }

      function loginUser(role, name, email, provider) {
        currentUser = { role, name, email, provider };
        isLoggedIn = true;
        setAppVisibility(true);

        document.getElementById('login-modal').classList.add('hidden');
        updateUserInterface();
        
        const roleNames = {
          customer: 'Customer',
          staff: 'Restaurant Staff',
          admin: 'Administrator'
        };
        
        const providerText = provider !== 'Direct' ? ` via ${provider}` : '';
        showToast(`Welcome ${name}! Logged in as ${roleNames[role]}${providerText}`);
        
        // Navigate to appropriate section
        if (role === 'staff') {
          document.querySelector('[data-section="orders"]').click();
        } else if (role === 'admin') {
          document.querySelector('[data-section="admin"]').click();
          renderAdminTables();
        } else {
          document.querySelector('[data-section="menu"]').click();
        }

        // Reset forms
        document.getElementById('email-login-form').reset();
        document.getElementById('customer-login-form').classList.remove('hidden');
        document.getElementById('staff-admin-login').classList.add('hidden');
      }

      function requireLogin(action) {
        if (!isLoggedIn) {
          showToast('Please login to continue');
          return false;
        }
        return true;
      }

      // Role Management
      function setupRoleSwitch() {
        const switchRoleBtn = document.getElementById('switch-role-btn');
        const loginModal = document.getElementById('login-modal');

        switchRoleBtn.addEventListener('click', () => {
          if (confirm('Switching roles will log you out. Continue?')) {
            logout();
            loginModal.classList.remove('hidden');
          }
        });

        // Logout
        document.getElementById('logout-btn').addEventListener('click', () => {
          if (confirm('Are you sure you want to logout?')) {
            logout();
          }
        });
      }

      function logout() {
        currentUser = null;
        isLoggedIn = false;
        setAppVisibility(false);
        cart = [];
        bentoSlots = [null, null, null, null];
        saveCartToStorage();
        updateCartDisplay();
        showToast('Logged out successfully');
        document.getElementById('login-modal').classList.remove('hidden');
      }

      function updateUserInterface() {
        if (!isLoggedIn || !currentUser) {
          return;
        }

        // Update user display
        const userName = currentUser.name;
        const userRole = currentUser.role.charAt(0).toUpperCase() + currentUser.role.slice(1);
        const initials = userName.split(' ').map(n => n[0]).join('');

        document.getElementById('user-name').textContent = userName;
        document.getElementById('user-role').textContent = userRole;
        document.getElementById('header-user-name').textContent = userName;
        document.getElementById('header-user-role').textContent = userRole;
        document.getElementById('user-initials').textContent = initials;

        // Show/hide navigation items based on role
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
          const section = link.dataset.section;
          
          if (section === 'builder') {
            // Bento Builder only for customers
            link.style.display = currentUser.role === 'customer' ? 'flex' : 'none';
          } else if (section === 'orders') {
            // Orders for all roles
            link.style.display = 'flex';
          } else if (section === 'admin') {
            // Admin panel only for admin
            link.style.display = currentUser.role === 'admin' ? 'flex' : 'none';
          } else if (section === 'menu') {
            // Menu for customers and staff (staff can view menu but not order)
            link.style.display = currentUser.role !== 'admin' ? 'flex' : 'none';
          }
        });

        // Show/hide cart icon based on role (only for customers)
        const miniCart = document.getElementById('mini-cart');
        if (currentUser.role === 'customer') {
          miniCart.style.display = 'block';
        } else {
          miniCart.style.display = 'none';
        }

        // Update notifications based on role
        updateRoleSpecificNotifications();
        
        // Render appropriate content
        renderOrders();
        if (currentUser.role === 'admin') {
          renderAdminTables();
        }
      }

      function updateRoleSpecificNotifications() {
        if (currentUser.role === 'customer') {
          notifications = [
            { id: 1, message: 'Your order #1235 is being prepared', read: false },
            { id: 2, message: 'New menu items available!', read: false },
            { id: 3, message: 'Special discount on sushi today', read: false }
          ];
        } else if (currentUser.role === 'staff') {
          notifications = [
            { id: 1, message: 'New order #1236 received from Jane Smith', read: false },
            { id: 2, message: 'Order #1235 ready for delivery', read: false },
            { id: 3, message: '3 pending orders need attention', read: false }
          ];
        } else if (currentUser.role === 'admin') {
          notifications = [
            { id: 1, message: 'New user registration: Alice Brown', read: false },
            { id: 2, message: 'Low stock alert: Salmon Nigiri', read: false },
            { id: 3, message: 'System backup completed successfully', read: false }
          ];
        }
        updateNotificationBadge();
      }


      // Navigation
      function setupNavigation() {
        const navLinks = document.querySelectorAll('.nav-link');
        const sections = ['menu', 'builder', 'orders', 'admin'];

        navLinks.forEach((link) => {
          link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetSection = link.dataset.section;

            // Hide all sections
            sections.forEach((section) => {
              document.getElementById(section).classList.add('hidden');
            });

            // Show target section
            document.getElementById(targetSection).classList.remove('hidden');

            // Update active nav
            navLinks.forEach((l) => {
              l.classList.remove('bg-primary', 'text-primary-foreground');
              l.classList.add('text-gray-700');
            });
            link.classList.add('bg-primary', 'text-primary-foreground');
            link.classList.remove('text-gray-700');

            // Update section title
            const titles = {
              menu: 'Browse Menu',
              builder: 'Bento Builder',
              orders: 'My Orders',
              admin: 'Admin Panel',
            };
            document.getElementById('section-title').textContent =
              titles[targetSection];

            currentSection = targetSection;

            // Close mobile menu
            closeMobileMenu();
          });
        });
      }

      // Render Menu Items
      function renderMenuItems(category = 'all', searchTerm = '') {
        const menuGrid = document.getElementById('menu-grid');
        menuGrid.innerHTML = '';

        const filteredItems = menuItems.filter(item => {
          const matchesCategory = category === 'all' || item.category === category;
          const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                               item.description.toLowerCase().includes(searchTerm.toLowerCase());
          return matchesCategory && matchesSearch;
        });

        if (filteredItems.length === 0) {
          menuGrid.innerHTML = '<p class="col-span-full text-center text-gray-600 py-8">No items found</p>';
          return;
        }

        filteredItems.forEach(item => {
          const card = document.createElement('article');
          card.className = 'bg-white rounded-lg border border-gray-200 overflow-hidden transition-smooth card-hover cursor-pointer';
          card.innerHTML = `
            <img
              src="${item.image || DEFAULT_ITEM_IMAGE}"
              alt="${item.alt || item.name}"
              width="400"
              height="300"
              loading="lazy"
              class="w-full h-48 object-cover"
              onerror="this.src='${DEFAULT_ITEM_IMAGE}'"
            />
            <div class="p-5">
              <h3 class="font-display font-semibold text-lg text-gray-900 mb-2">
                ${item.name}
              </h3>
              <p class="text-gray-600 text-sm mb-4">
                ${item.description}
              </p>
              <div class="flex items-center justify-between">
                <span class="font-semibold text-xl text-gray-900">₱${item.price.toFixed(2)}</span>
                <button
                  class="add-to-bento px-4 py-2 rounded-lg bg-primary text-primary-foreground font-normal hover:bg-[hsl(13,75%,52%)] transition-smooth focus-visible"
                  data-item="${item.name}"
                  data-price="${item.price}"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          `;
          menuGrid.appendChild(card);
        });

        setupAddToBento();
      }

      // Category Filters
      function setupCategoryFilters() {
        const filters = document.querySelectorAll('.category-filter');
        filters.forEach((filter) => {
          filter.addEventListener('click', () => {
            currentCategory = filter.dataset.category;
            
            filters.forEach((f) => {
              f.classList.remove('bg-primary', 'text-primary-foreground');
              f.classList.add('bg-gray-100', 'text-gray-700');
            });
            filter.classList.add('bg-primary', 'text-primary-foreground');
            filter.classList.remove('bg-gray-100', 'text-gray-700');

            const searchTerm = document.getElementById('search-input').value;
            renderMenuItems(currentCategory, searchTerm);
          });
        });
      }

      // Search Functionality
      function setupSearch() {
        const searchInput = document.getElementById('search-input');
        searchInput.addEventListener('input', (e) => {
          const searchTerm = e.target.value;
          renderMenuItems(currentCategory, searchTerm);
        });
      }

      // Add to Bento
      function setupAddToBento() {
        const addButtons = document.querySelectorAll('.add-to-bento');
        addButtons.forEach((button) => {
          button.addEventListener('click', (e) => {
            e.stopPropagation();
            
            // Check if user is logged in
            if (!requireLogin()) {
              return;
            }

            // Check if user is customer
            if (currentUser.role !== 'customer') {
              showToast('Only customers can add items to cart');
              return;
            }

            const item = button.dataset.item;
            const price = parseFloat(button.dataset.price);

            cart.push({ item, price });
            saveCartToStorage();
            updateCartDisplay();
            showToast(`${item} added to cart!`);
          });
        });
      }

      // Notifications
      function setupNotifications() {
        const notificationBtn = document.getElementById('notification-btn');
        notificationBtn.addEventListener('click', () => {
          showNotificationPanel();
        });
      }

      function showNotificationPanel() {
        const unreadCount = notifications.filter(n => !n.read).length;
        const notificationList = notifications.map(n => 
          `<div class="p-4 border-b border-gray-200 ${n.read ? 'bg-gray-50' : 'bg-white'}">
            <p class="text-gray-900">${n.message}</p>
          </div>`
        ).join('');

        const panel = document.createElement('div');
        panel.className = 'fixed top-20 right-8 bg-white rounded-lg border-2 border-gray-200 w-80 max-h-96 overflow-y-auto z-50';
        panel.innerHTML = `
          <div class="p-4 border-b border-gray-200 flex justify-between items-center">
            <h3 class="font-display font-bold text-lg text-gray-900">Notifications</h3>
            <button id="close-notifications" class="text-gray-400 hover:text-gray-600">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            </button>
          </div>
          ${notificationList}
          <div class="p-4">
            <button id="mark-all-read" class="w-full px-4 py-2 rounded-lg bg-primary text-primary-foreground font-normal hover:bg-[hsl(13,75%,52%)] transition-smooth">
              Mark All as Read
            </button>
          </div>
        `;

        document.body.appendChild(panel);

        document.getElementById('close-notifications').addEventListener('click', () => {
          panel.remove();
        });

        document.getElementById('mark-all-read').addEventListener('click', () => {
          notifications.forEach(n => n.read = true);
          updateNotificationBadge();
          panel.remove();
          showToast('All notifications marked as read');
        });

        document.addEventListener('click', (e) => {
          if (!panel.contains(e.target) && e.target.id !== 'notification-btn') {
            panel.remove();
          }
        }, { once: true });
      }

      function updateNotificationBadge() {
        const badge = document.getElementById('notification-badge');
        const unreadCount = notifications.filter(n => !n.read).length;
        badge.style.display = unreadCount > 0 ? 'block' : 'none';
      }

      // Bento Builder
      function setupBentoBuilder() {
        updateBuilderItems();
        
        const slots = document.querySelectorAll('.bento-slot');

        slots.forEach((slot, index) => {
          slot.addEventListener('dragover', (e) => {
            e.preventDefault();
            slot.classList.add('border-primary');
          });

          slot.addEventListener('dragleave', () => {
            slot.classList.remove('border-primary');
          });

          slot.addEventListener('drop', (e) => {
            e.preventDefault();
            slot.classList.remove('border-primary');

            const item = e.dataTransfer.getData('item');
            const price = parseFloat(e.dataTransfer.getData('price'));

            bentoSlots[index] = { item, price };
            updateBentoDisplay();
            showToast(`${item} added to slot ${index + 1}!`);
          });

          slot.addEventListener('click', () => {
            if (bentoSlots[index]) {
              bentoSlots[index] = null;
              updateBentoDisplay();
              showToast('Item removed from slot!');
            }
          });
        });
      }

      function updateBuilderItems() {
        const builderItemsContainer = document.getElementById('builder-items');
        builderItemsContainer.innerHTML = '';

        if (cart.length === 0) {
          builderItemsContainer.innerHTML = '<p class="text-center text-gray-600 py-8">Your cart is empty. Add items from the menu!</p>';
          return;
        }

        const uniqueItems = {};
        cart.forEach(cartItem => {
          if (!uniqueItems[cartItem.item]) {
            uniqueItems[cartItem.item] = { ...cartItem, count: 1 };
          } else {
            uniqueItems[cartItem.item].count++;
          }
        });

        Object.values(uniqueItems).forEach(item => {
          const menuItem = menuItems.find(m => m.name === item.item);
          const icon = menuItem ? menuItem.icon : '🍱';

          const itemDiv = document.createElement('div');
          itemDiv.className = 'builder-item flex items-center justify-between p-4 border border-gray-200 rounded-lg cursor-move hover:bg-gray-50 transition-smooth';
          itemDiv.draggable = true;
          itemDiv.dataset.item = item.item;
          itemDiv.dataset.price = item.price;
          
          itemDiv.innerHTML = `
            <div class="flex items-center gap-3 flex-1">
              <span class="text-3xl">${icon}</span>
              <div>
                <h4 class="font-semibold text-gray-900">${item.item}</h4>
                <p class="text-sm text-gray-600">₱${item.price.toFixed(2)} ${item.count > 1 ? `(x${item.count} in cart)` : ''}</p>
              </div>
            </div>
            <button
              class="add-to-slot px-4 py-2 rounded-lg bg-secondary text-secondary-foreground font-normal hover:bg-[hsl(13,75%,62%)] transition-smooth focus-visible"
            >
              Add
            </button>
          `;

          itemDiv.addEventListener('dragstart', (e) => {
            e.dataTransfer.setData('item', item.item);
            e.dataTransfer.setData('price', item.price);
            itemDiv.classList.add('dragging');
          });

          itemDiv.addEventListener('dragend', () => {
            itemDiv.classList.remove('dragging');
          });

          itemDiv.querySelector('.add-to-slot').addEventListener('click', () => {
            const emptySlotIndex = bentoSlots.findIndex(slot => slot === null);
            if (emptySlotIndex !== -1) {
              bentoSlots[emptySlotIndex] = { item: item.item, price: item.price };
              updateBentoDisplay();
              showToast(`${item.item} added to slot ${emptySlotIndex + 1}!`);
            } else {
              showToast('All slots are full!');
            }
          });

          builderItemsContainer.appendChild(itemDiv);
        });
      }

      function updateBentoDisplay() {
        const slots = document.querySelectorAll('.bento-slot');
        let total = 0;

        slots.forEach((slot, index) => {
          if (bentoSlots[index]) {
            const { item, price } = bentoSlots[index];
            const menuItem = menuItems.find(m => m.name === item);
            const icon = menuItem ? menuItem.icon : '🍱';
            
            slot.innerHTML = `
              <div class="text-center">
                <div class="text-3xl mb-2">${icon}</div>
                <p class="font-semibold text-gray-900 text-sm mb-1">${item}</p>
                <p class="text-xs text-gray-600">₱${price.toFixed(2)}</p>
              </div>
            `;
            slot.classList.remove('border-dashed', 'text-gray-400');
            slot.classList.add(
              'border-solid',
              'border-tertiary',
              'bg-gray-50',
              'cursor-pointer',
            );
            total += price;
          } else {
            slot.innerHTML = '<span>Slot ' + (index + 1) + '</span>';
            slot.classList.add('border-dashed', 'text-gray-400');
            slot.classList.remove(
              'border-solid',
              'border-tertiary',
              'bg-gray-50',
              'cursor-pointer',
            );
          }
        });

        const bentoTotalElement = document.getElementById('bento-total');
        if (bentoTotalElement) {
          bentoTotalElement.textContent = '₱' + total.toFixed(2);
        }
      }

      // Bento Customization
      function setupBentoCustomization() {
        // Check if elements exist before setting up
        const boxStyleButtons = document.querySelectorAll('.box-style-btn');
        const quickAddButtons = document.querySelectorAll('.quick-add-btn');
        const extraCheckboxes = document.querySelectorAll('.extra-checkbox');

        // Box Style Selection
        if (boxStyleButtons.length > 0) {
          boxStyleButtons.forEach(btn => {
            btn.addEventListener('click', () => {
              boxStyleButtons.forEach(b => {
                b.classList.remove('border-primary', 'bg-primary', 'bg-opacity-10');
                b.classList.add('border-gray-300');
              });
              btn.classList.add('border-primary', 'bg-primary', 'bg-opacity-10');
              btn.classList.remove('border-gray-300');
              
              bentoBoxStyle = btn.dataset.style;
              const styleNames = {
                traditional: 'Traditional Style',
                modern: 'Modern Style',
                eco: 'Eco-Friendly Style',
                premium: 'Premium Style'
              };
              const displayElement = document.getElementById('box-style-display');
              if (displayElement) {
                displayElement.textContent = styleNames[bentoBoxStyle];
              }
              showToast(`${styleNames[bentoBoxStyle]} selected!`);
            });
          });
        }

        // Quick Add Categories
        if (quickAddButtons.length > 0) {
          quickAddButtons.forEach(btn => {
            btn.addEventListener('click', () => {
              const category = btn.dataset.category;
              const categoryItems = menuItems.filter(item => item.category === category);
              
              if (categoryItems.length === 0) {
                showToast('No items in this category');
                return;
              }

              // Add first available item from category to first empty slot
              const emptySlotIndex = bentoSlots.findIndex(slot => slot === null);
              if (emptySlotIndex !== -1) {
                const randomItem = categoryItems[Math.floor(Math.random() * categoryItems.length)];
                bentoSlots[emptySlotIndex] = { item: randomItem.name, price: randomItem.price };
                updateBentoDisplay();
                showToast(`${randomItem.name} added to slot ${emptySlotIndex + 1}!`);
              } else {
                showToast('All slots are full! Remove an item first.');
              }
            });
          });
        }

        // Extras Checkboxes
        if (extraCheckboxes.length > 0) {
          extraCheckboxes.forEach(checkbox => {
            checkbox.addEventListener('change', (e) => {
              const extraName = e.target.dataset.extra;
              const extraPrice = parseFloat(e.target.dataset.price);
              
              if (e.target.checked) {
                bentoExtras.push({ 
                  name: extraName.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' '), 
                  price: extraPrice 
                });
                showToast(`${extraName.split('-').join(' ')} added!`);
              } else {
                bentoExtras = bentoExtras.filter(extra => 
                  extra.name.toLowerCase().replace(' ', '-') !== extraName
                );
              }
              updateBentoDisplay();
            });
          });
        }
      }

      // Checkout
      function setupCheckout() {
        document
          .getElementById('checkout-btn')
          .addEventListener('click', () => {
            if (!requireLogin()) {
              return;
            }

            if (currentUser.role !== 'customer') {
              showToast('Only customers can place orders');
              return;
            }

            const hasItems = bentoSlots.some((slot) => slot !== null);
            if (hasItems) {
              // Add bento items to cart
              bentoSlots.forEach(slot => {
                if (slot) {
                  cart.push({ item: slot.item, price: slot.price });
                }
              });
              
              // Add extras to cart
              bentoExtras.forEach(extra => {
                if (extra.price > 0) {
                  cart.push({ item: extra.name, price: extra.price });
                }
              });

              saveCartToStorage();
              updateCartDisplay();
              
              showToast('Bento box added to cart!');
              
              // Clear bento builder
              bentoSlots = [null, null, null, null];
              bentoExtras = [];
              const extraCheckboxes = document.querySelectorAll('.extra-checkbox');
              if (extraCheckboxes.length > 0) {
                extraCheckboxes.forEach(cb => cb.checked = false);
              }
              const specialInstructions = document.getElementById('special-instructions');
              if (specialInstructions) {
                specialInstructions.value = '';
              }
              updateBentoDisplay();
              
              // Open cart modal
              setTimeout(() => {
                openCartModal();
              }, 500);
            } else {
              showToast('Please add items to your bento box!');
            }
          });

        // Mini cart click - open cart modal
        document.getElementById('mini-cart').addEventListener('click', () => {
          if (!requireLogin()) {
            return;
          }

          if (currentUser.role !== 'customer') {
            showToast('Only customers can view cart');
            return;
          }

          if (cart.length === 0) {
            showToast('Your cart is empty! Add items from the menu.');
            return;
          }
          openCartModal();
        });

        // Close cart modal
        document.getElementById('close-cart-modal').addEventListener('click', () => {
          closeCartModal();
        });

        // Clear cart
        document.getElementById('clear-cart-btn').addEventListener('click', () => {
          if (cart.length === 0) {
            showToast('Cart is already empty!');
            return;
          }
          if (confirm('Are you sure you want to clear your cart?')) {
            cart = [];
            bentoSlots = [null, null, null, null];
            bentoExtras = [];
            saveCartToStorage();
            updateCartDisplay();
            updateBentoDisplay();
            renderCartItems();

            // Close modal and keep user on the menu with an empty-cart notice
            closeCartModal();
            document.querySelector('[data-section="menu"]')?.click();
            showToast('Your cart is empty');
          }
        });

        // Proceed to checkout from modal - Open payment modal
        document.getElementById('proceed-checkout-btn').addEventListener('click', () => {
          if (!requireLogin()) {
            closeCartModal();
            return;
          }

          if (currentUser.role !== 'customer') {
            showToast('Only customers can place orders');
            closeCartModal();
            return;
          }

          if (cart.length === 0) {
            showToast('Your cart is empty!');
            return;
          }
          
          closeCartModal();
          openPaymentModal();
        });

        // Close modal when clicking outside
        document.getElementById('cart-modal').addEventListener('click', (e) => {
          if (e.target.id === 'cart-modal') {
            closeCartModal();
          }
        });
      }

      function openCartModal() {
        if (cart.length === 0) {
          showToast('Your cart is empty! Browse the menu to add items.');
          return;
        }
        document.getElementById('cart-modal').classList.remove('hidden');
        renderCartItems();
      }

      function closeCartModal() {
        document.getElementById('cart-modal').classList.add('hidden');
      }

      function renderCartItems() {
        const container = document.getElementById('cart-items-container');
        const modalTotal = document.getElementById('cart-modal-total');
        
        if (cart.length === 0) {
          container.innerHTML = `
            <div class="text-center py-12">
              <svg class="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path>
              </svg>
              <p class="text-gray-600 text-lg">Your cart is empty</p>
              <p class="text-gray-500 text-sm mt-2">Add items from the menu to get started!</p>
            </div>
          `;
          modalTotal.textContent = '$0.00';
          return;
        }

        // Group items by name
        const groupedItems = {};
        cart.forEach((item, index) => {
          if (!groupedItems[item.item]) {
            groupedItems[item.item] = {
              name: item.item,
              price: item.price,
              quantity: 1,
              indices: [index]
            };
          } else {
            groupedItems[item.item].quantity++;
            groupedItems[item.item].indices.push(index);
          }
        });

        const total = cart.reduce((sum, item) => sum + item.price, 0);
        modalTotal.textContent = '₱' + total.toFixed(2);

        container.innerHTML = Object.values(groupedItems).map(item => `
          <div class="flex items-center justify-between p-4 border border-gray-200 rounded-lg mb-3 hover:bg-gray-50 transition-smooth">
            <div class="flex-1">
              <h4 class="font-semibold text-gray-900">${item.name}</h4>
              <p class="text-sm text-gray-600">₱${item.price.toFixed(2)} each</p>
            </div>
            <div class="flex items-center gap-4">
              <div class="flex items-center gap-2">
                <button 
                  class="decrease-qty w-8 h-8 rounded-lg bg-gray-200 hover:bg-gray-300 flex items-center justify-center transition-smooth"
                  data-item="${item.name}"
                >
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 12H4"></path>
                  </svg>
                </button>
                <span class="font-semibold text-gray-900 w-8 text-center">${item.quantity}</span>
                <button 
                  class="increase-qty w-8 h-8 rounded-lg bg-gray-200 hover:bg-gray-300 flex items-center justify-center transition-smooth"
                  data-item="${item.name}"
                  data-price="${item.price}"
                >
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path>
                  </svg>
                </button>
              </div>
              <span class="font-bold text-gray-900 w-20 text-right">₱${(item.price * item.quantity).toFixed(2)}</span>
              <button 
                class="remove-item text-primary hover:text-[hsl(13,75%,52%)] transition-smooth"
                data-item="${item.name}"
              >
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                </svg>
              </button>
            </div>
          </div>
        `).join('');

        // Setup event listeners for cart actions
        setupCartItemActions();
      }

      function setupCartItemActions() {
        // Remove item
        document.querySelectorAll('.remove-item').forEach(btn => {
          btn.addEventListener('click', () => {
            const itemName = btn.dataset.item;
            cart = cart.filter(item => item.item !== itemName);
            saveCartToStorage();
            updateCartDisplay();
            renderCartItems();
            showToast(`${itemName} removed from cart`);
          });
        });

        // Decrease quantity
        document.querySelectorAll('.decrease-qty').forEach(btn => {
          btn.addEventListener('click', () => {
            const itemName = btn.dataset.item;
            const index = cart.findIndex(item => item.item === itemName);
            if (index !== -1) {
              cart.splice(index, 1);
              saveCartToStorage();
              updateCartDisplay();
              renderCartItems();
            }
          });
        });

        // Increase quantity
        document.querySelectorAll('.increase-qty').forEach(btn => {
          btn.addEventListener('click', () => {
            const itemName = btn.dataset.item;
            const price = parseFloat(btn.dataset.price);
            cart.push({ item: itemName, price: price });
            saveCartToStorage();
            updateCartDisplay();
            renderCartItems();
          });
        });
      }

      // Cart Management
      function updateCartDisplay() {
        const count = cart.length;
        const total = cart.reduce((sum, item) => sum + item.price, 0);

        const cartContent = document.getElementById('cart-content');
        const cartEmptyMessage = document.getElementById('cart-empty-message');
        const cartCount = document.getElementById('cart-count');
        const cartTotal = document.getElementById('cart-total');

        if (count === 0) {
          // Show empty message, hide cart content
          cartContent.classList.add('hidden');
          cartEmptyMessage.classList.remove('hidden');
          cartCount.textContent = '0';
        } else {
          // Show cart content, hide empty message
          cartContent.classList.remove('hidden');
          cartEmptyMessage.classList.add('hidden');
          cartCount.textContent = count;
          cartTotal.textContent = '₱' + total.toFixed(2);
        }
        
        updateBuilderItems();
      }

      function saveCartToStorage() {
        localStorage.setItem('bentoCart', JSON.stringify(cart));
      }

      function loadCartFromStorage() {
        const stored = localStorage.getItem('bentoCart');
        if (stored) {
          cart = JSON.parse(stored);
        }
      }

      // Mobile Menu
      function setupMobileMenu() {
        const toggle = document.getElementById('mobile-menu-toggle');
        const sidebar = document.getElementById('sidebar');
        const overlay = document.getElementById('mobile-overlay');

        toggle.addEventListener('click', () => {
          sidebar.classList.toggle('sidebar-mobile-hidden');
          sidebar.classList.toggle('sidebar-mobile-visible');
          overlay.classList.toggle('hidden');
        });

        overlay.addEventListener('click', closeMobileMenu);
      }

      function closeMobileMenu() {
        const sidebar = document.getElementById('sidebar');
        const overlay = document.getElementById('mobile-overlay');
        sidebar.classList.add('sidebar-mobile-hidden');
        sidebar.classList.remove('sidebar-mobile-visible');
        overlay.classList.add('hidden');
      }

      // Admin Modal
      function setupAdminModal() {
        const modal = document.getElementById('add-item-modal');
        const openBtn = document.getElementById('add-item-btn');
        const closeBtn = document.getElementById('close-modal');
        const cancelBtn = document.getElementById('cancel-modal');
        const form = document.getElementById('add-item-form');

        openBtn.addEventListener('click', () => {
          modal.classList.remove('hidden');
        });

        closeBtn.addEventListener('click', () => {
          modal.classList.add('hidden');
          form.reset();
        });

        cancelBtn.addEventListener('click', () => {
          modal.classList.add('hidden');
          form.reset();
        });

        form.addEventListener('submit', (e) => {
          e.preventDefault();
          
          const newItem = {
            name: document.getElementById('item-name').value,
            category: document.getElementById('item-category').value,
            price: parseFloat(document.getElementById('item-price').value),
            description: document.getElementById('item-description').value
          };

          menuItems.push(newItem);
          renderMenuItems(currentCategory);
          renderMenuItemsTable();
          showToast(`${newItem.name} added to menu!`);
          
          modal.classList.add('hidden');
          form.reset();
        });

        modal.addEventListener('click', (e) => {
          if (e.target === modal) {
            modal.classList.add('hidden');
            form.reset();
          }
        });
      }

      // Toast Notifications
      function showToast(message) {
        const container = document.getElementById('toast-container');
        const toast = document.createElement('div');
        toast.className =
          'toast bg-white border border-gray-200 rounded-lg px-6 py-4 text-gray-900 font-normal';
        toast.textContent = message;

        container.appendChild(toast);

        setTimeout(() => {
          toast.style.opacity = '0';
          setTimeout(() => toast.remove(), 200);
        }, 3000);
      }

      // Payment Modal
      function setupPaymentModal() {
        const paymentModal = document.getElementById('payment-modal');
        const closePaymentBtn = document.getElementById('close-payment-modal');
        const cancelPaymentBtn = document.getElementById('cancel-payment');
        const paymentForm = document.getElementById('payment-form');
        const paymentMethodSelect = document.getElementById('payment-method');
        const cardDetails = document.getElementById('card-details');

        closePaymentBtn.addEventListener('click', closePaymentModal);
        cancelPaymentBtn.addEventListener('click', closePaymentModal);

        // Payment method button selection
        document.querySelectorAll('.payment-method-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            // Remove selection from all buttons
            document.querySelectorAll('.payment-method-btn').forEach(b => {
              b.classList.remove('border-primary', 'bg-primary', 'bg-opacity-10');
              b.classList.add('border-gray-300');
            });
            
            // Add selection to clicked button
            btn.classList.add('border-primary', 'bg-primary', 'bg-opacity-10');
            btn.classList.remove('border-gray-300');
            
            // Set selected payment method
            const method = btn.dataset.method;
            document.getElementById('selected-payment-method').value = method;
            document.getElementById('payment-method').value = '';
            
            // Hide card details for e-wallets and delivery partners
            cardDetails.classList.add('hidden');
          });
        });

        paymentMethodSelect.addEventListener('change', (e) => {
          if (e.target.value) {
            // Clear button selections
            document.querySelectorAll('.payment-method-btn').forEach(b => {
              b.classList.remove('border-primary', 'bg-primary', 'bg-opacity-10');
              b.classList.add('border-gray-300');
            });
            
            document.getElementById('selected-payment-method').value = e.target.value;
            
            if (e.target.value === 'Credit Card' || e.target.value === 'Debit Card') {
              cardDetails.classList.remove('hidden');
            } else {
              cardDetails.classList.add('hidden');
            }
          }
        });

        // Map location selector
        document.getElementById('use-map-btn').addEventListener('click', () => {
          openMapModal();
        });


        paymentForm.addEventListener('submit', (e) => {
          e.preventDefault();
          
          const selectedMethod = document.getElementById('selected-payment-method').value;
          const dropdownMethod = document.getElementById('payment-method').value;
          const paymentMethod = selectedMethod || dropdownMethod;
          
          if (!paymentMethod) {
            showToast('Please select a payment method');
            return;
          }

          const deliveryAddress = document.getElementById('delivery-address').value;
          if (!deliveryAddress) {
            showToast('Please enter delivery address');
            return;
          }
          
          const total = cart.reduce((sum, item) => sum + item.price, 0);
          const orderNumber = Math.floor(Math.random() * 9000) + 1000;

          
          // Create new order
          const newOrder = {
            id: orderNumber,
            items: [],
            total: total,
            status: 'pending',
            date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
            customer: currentUser.name,
            paymentMethod: paymentMethod,
            deliveryAddress: deliveryAddress
          };


          // Group cart items
          const groupedItems = {};
          cart.forEach(item => {
            if (!groupedItems[item.item]) {
              groupedItems[item.item] = { name: item.item, price: item.price, quantity: 1 };
            } else {
              groupedItems[item.item].quantity++;
            }
          });
          newOrder.items = Object.values(groupedItems);

          orders.unshift(newOrder);
          
          showToast(`Order #${orderNumber} placed successfully! Total: ₱${total.toFixed(2)} - Payment: ${paymentMethod}`);
          
          // Clear cart
          cart = [];
          saveCartToStorage();
          updateCartDisplay();
          closePaymentModal();
          
          // Add notification
          notifications.unshift({
            id: Date.now(),
            message: `Order #${orderNumber} has been placed and is being prepared`,
            read: false
          });
          updateNotificationBadge();
          
          // Update orders display if on orders page
          renderOrders();
        });

        paymentModal.addEventListener('click', (e) => {
          if (e.target.id === 'payment-modal') {
            closePaymentModal();
          }
        });
      }

      function openPaymentModal() {
        const total = cart.reduce((sum, item) => sum + item.price, 0);
        document.getElementById('payment-total').textContent = '₱' + total.toFixed(2);
        document.getElementById('payment-modal').classList.remove('hidden');
      }

      function closePaymentModal() {
        document.getElementById('payment-modal').classList.add('hidden');
        document.getElementById('payment-form').reset();
        document.getElementById('card-details').style.display = 'block';
      }

      // Orders Management
      function renderOrders(filterStatus = 'all') {
        if (!isLoggedIn || !currentUser) {
          return;
        }

        const container = document.getElementById('orders-container');
        const ordersTitle = document.getElementById('orders-title');
        const orderFilters = document.getElementById('order-filters');

        // Show different views based on user role
        if (currentUser.role === 'staff') {
          ordersTitle.textContent = 'All Orders - Kitchen View';
          orderFilters.classList.remove('hidden');
          orderFilters.classList.add('flex');
        } else if (currentUser.role === 'admin') {
          ordersTitle.textContent = 'All Orders - Admin View';
          orderFilters.classList.remove('hidden');
          orderFilters.classList.add('flex');
        } else {
          ordersTitle.textContent = 'My Orders';
          orderFilters.classList.add('hidden');
        }

        let filteredOrders = orders;
        
        // Filter by customer for regular users
        if (currentUser.role === 'customer') {
          filteredOrders = orders.filter(order => order.customer === currentUser.name);
        }
        
        // Filter by status
        if (filterStatus !== 'all') {
          filteredOrders = filteredOrders.filter(order => order.status === filterStatus);
        }

        if (filteredOrders.length === 0) {
          container.innerHTML = '<p class="text-center text-gray-600 py-8">No orders found</p>';
          return;
        }

        container.innerHTML = filteredOrders.map(order => {
          const statusColors = {
            pending: 'bg-gray-200 text-gray-900',
            preparing: 'bg-warning text-gray-900',
            delivered: 'bg-success text-white'
          };

          const canUpdateStatus = currentUser.role === 'staff';
          const isAdmin = currentUser.role === 'admin';

          return `
            <article class="bg-white rounded-lg border border-gray-200 p-6">
              <div class="flex items-start justify-between mb-4">
                <div>
                  <h3 class="font-display font-semibold text-xl text-gray-900 mb-2">
                    Order #${order.id}
                  </h3>
                  <p class="text-gray-600 text-sm">Placed on ${order.date}</p>
                  ${canUpdateStatus ? `<p class="text-gray-600 text-sm">Customer: ${order.customer}</p>` : ''}
                  <p class="text-gray-600 text-sm">Payment: ${order.paymentMethod}</p>
                </div>
                <div class="flex flex-col gap-2 items-end">
                  <span class="px-4 py-2 rounded-lg ${statusColors[order.status]} font-normal text-sm capitalize">
                    ${order.status}
                  </span>
                  ${canUpdateStatus ? `
                    <select class="update-order-status px-3 py-1 rounded-lg border border-gray-300 text-sm" data-order-id="${order.id}">
                      <option value="">Update Status</option>
                      <option value="pending">Pending</option>
                      <option value="preparing">Preparing</option>
                      <option value="delivered">Delivered</option>
                    </select>
                  ` : ''}
                  ${isAdmin ? `
                    <button class="delete-order px-3 py-1 rounded-lg bg-red-100 text-red-600 text-sm hover:bg-red-200" data-order-id="${order.id}">
                      Delete
                    </button>
                  ` : ''}
                </div>
              </div>
              <div class="border-t border-gray-200 pt-4 mb-4">
                <ul class="space-y-2 text-gray-700">
                  ${order.items.map(item => `<li>${item.name} x${item.quantity} - ₱${(item.price * item.quantity).toFixed(2)}</li>`).join('')}
                </ul>
              </div>
              <div class="flex items-center justify-between">
                <span class="font-semibold text-xl text-gray-900">₱${order.total.toFixed(2)}</span>
                ${currentUser.role === 'customer' ? `
                  <button class="reorder-btn px-6 py-2 rounded-lg bg-secondary text-secondary-foreground font-normal hover:bg-[hsl(13,75%,62%)] transition-smooth focus-visible" data-order-id="${order.id}">
                    Reorder
                  </button>
                ` : ''}
              </div>
            </article>
          `;
        }).join('');

        // Setup reorder buttons
        document.querySelectorAll('.reorder-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            const orderId = parseInt(btn.dataset.orderId);
            const order = orders.find(o => o.id === orderId);
            if (order) {
              order.items.forEach(item => {
                for (let i = 0; i < item.quantity; i++) {
                  cart.push({ item: item.name, price: item.price });
                }
              });
              saveCartToStorage();
              updateCartDisplay();
              showToast('Items added to cart!');
              document.querySelector('[data-section="menu"]').click();
            }
          });
        });

        // Setup status update dropdowns (Staff only)
        document.querySelectorAll('.update-order-status').forEach(select => {
          select.addEventListener('change', (e) => {
            if (currentUser.role !== 'staff') {
              showToast('Only restaurant staff can update order status');
              return;
            }

            const orderId = parseInt(e.target.dataset.orderId);
            const newStatus = e.target.value;
            if (newStatus) {
              const order = orders.find(o => o.id === orderId);
              if (order) {
                order.status = newStatus;
                showToast(`Order #${orderId} status updated to ${newStatus}`);
                renderOrders(document.querySelector('.order-filter-btn.bg-primary')?.dataset.status || 'all');
                
                // Add notification
                notifications.unshift({
                  id: Date.now(),
                  message: `Order #${orderId} status changed to ${newStatus} by ${currentUser.name}`,
                  read: false
                });
                updateNotificationBadge();
              }
            }
          });
        });

        // Setup delete order buttons (Admin only)
        document.querySelectorAll('.delete-order').forEach(btn => {
          btn.addEventListener('click', () => {
            if (currentUser.role !== 'admin') {
              showToast('Only administrators can delete orders');
              return;
            }

            const orderId = parseInt(btn.dataset.orderId);
            if (confirm(`Are you sure you want to delete order #${orderId}?`)) {
              const index = orders.findIndex(o => o.id === orderId);
              if (index !== -1) {
                orders.splice(index, 1);
                showToast(`Order #${orderId} deleted`);
                renderOrders(document.querySelector('.order-filter-btn.bg-primary')?.dataset.status || 'all');
              }
            }
          });
        });

        if (isLoggedIn && currentUser.role === 'admin') {
          renderAdminAnalytics();
        }
      }

      function setupOrderFilters() {
        document.querySelectorAll('.order-filter-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            document.querySelectorAll('.order-filter-btn').forEach(b => {
              b.classList.remove('bg-primary', 'text-primary-foreground');
              b.classList.add('bg-gray-100', 'text-gray-700');
            });
            btn.classList.add('bg-primary', 'text-primary-foreground');
            btn.classList.remove('bg-gray-100', 'text-gray-700');
            
            renderOrders(btn.dataset.status);
          });
        });
      }

      // Admin Panel
      function setupAdminTabs() {
        document.querySelectorAll('.admin-tab').forEach(tab => {
          tab.addEventListener('click', () => {
            const tabName = tab.dataset.tab;
            
            // Update tab styles
            document.querySelectorAll('.admin-tab').forEach(t => {
              t.classList.remove('text-primary', 'border-b-2', 'border-primary');
              t.classList.add('text-gray-600');
            });
            tab.classList.add('text-primary', 'border-b-2', 'border-primary');
            tab.classList.remove('text-gray-600');
            
            // Show/hide tab content
            document.querySelectorAll('.admin-tab-content').forEach(content => {
              content.classList.add('hidden');
            });
            document.getElementById(`admin-${tabName}-tab`).classList.remove('hidden');

            if (tabName === 'analytics' && isLoggedIn && currentUser.role === 'admin') {
              renderAdminAnalytics();
            }
          });
        });
      }

      function renderAdminTables() {
        renderMenuItemsTable();
        renderUsersTable();
        renderAdminAnalytics();
      }

      function renderMenuItemsTable() {
        if (!isLoggedIn || currentUser.role !== 'admin') {
          return;
        }

        const tbody = document.getElementById('menu-items-table');
        tbody.innerHTML = menuItems.slice(0, 10).map((item, index) => `
          <tr>
            <td class="px-6 py-4 text-gray-900">${item.name}</td>
            <td class="px-6 py-4 text-gray-700 capitalize">${item.category}</td>
            <td class="px-6 py-4 text-gray-900">₱${item.price.toFixed(2)}</td>
            <td class="px-6 py-4 text-gray-700">In Stock</td>
            <td class="px-6 py-4">
              <label class="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" checked class="sr-only peer" />
                <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-tertiary rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-tertiary"></div>
              </label>
            </td>
            <td class="px-6 py-4">
              <button class="edit-menu-item text-tertiary hover:text-[hsl(100,45%,40%)] font-normal transition-smooth mr-4" data-index="${index}">
                Edit
              </button>
              <button class="delete-menu-item text-primary hover:text-[hsl(13,75%,52%)] font-normal transition-smooth" data-index="${index}">
                Delete
              </button>
            </td>
          </tr>
        `).join('');

        // Setup edit/delete buttons
        document.querySelectorAll('.delete-menu-item').forEach(btn => {
          btn.addEventListener('click', () => {
            if (confirm('Are you sure you want to delete this item?')) {
              const index = parseInt(btn.dataset.index);
              menuItems.splice(index, 1);
              renderMenuItemsTable();
              renderMenuItems(currentCategory);
              showToast('Menu item deleted');
            }
          });
        });
      }

      function renderUsersTable() {
        if (!isLoggedIn || currentUser.role !== 'admin') {
          return;
        }

        const tbody = document.getElementById('users-table');
        tbody.innerHTML = users.map((user, index) => `
          <tr>
            <td class="px-6 py-4 text-gray-900">${user.name}</td>
            <td class="px-6 py-4 text-gray-700">${user.email}</td>
            <td class="px-6 py-4">
              <span class="px-3 py-1 rounded-lg ${user.role === 'admin' ? 'bg-primary' : user.role === 'staff' ? 'bg-tertiary' : 'bg-gray-200'} text-white text-sm capitalize">
                ${user.role}
              </span>
            </td>
            <td class="px-6 py-4">
              <span class="px-3 py-1 rounded-lg ${user.status === 'active' ? 'bg-success' : 'bg-gray-200'} text-white text-sm capitalize">
                ${user.status}
              </span>
            </td>
            <td class="px-6 py-4">
              <button class="edit-user text-tertiary hover:text-[hsl(100,45%,40%)] font-normal transition-smooth mr-4" data-index="${index}">
                Edit
              </button>
              <button class="delete-user text-primary hover:text-[hsl(13,75%,52%)] font-normal transition-smooth" data-index="${index}">
                ${user.status === 'active' ? 'Deactivate' : 'Activate'}
              </button>
            </td>
          </tr>
        `).join('');

        // Setup user management buttons
        document.querySelectorAll('.delete-user').forEach(btn => {
          btn.addEventListener('click', () => {
            const index = parseInt(btn.dataset.index);
            users[index].status = users[index].status === 'active' ? 'inactive' : 'active';
            renderUsersTable();
            showToast(`User ${users[index].status === 'active' ? 'activated' : 'deactivated'}`);
          });
        });
      }

      function renderAdminAnalytics() {
        if (!isLoggedIn || currentUser.role !== 'admin') {
          return;
        }

        const statsContainer = document.getElementById('analytics-stats');
        const chartContainer = document.getElementById('sales-chart');
        const topItemsList = document.getElementById('top-items-list');
        const recentOrdersList = document.getElementById('recent-orders-list');

        if (!statsContainer || !chartContainer || !topItemsList || !recentOrdersList) {
          return;
        }

        const totalSales = orders.reduce((sum, order) => sum + order.total, 0);
        const totalOrders = orders.length;
        const avgOrder = totalOrders ? totalSales / totalOrders : 0;
        const deliveredOrders = orders.filter(order => order.status === 'delivered').length;

        // Stats cards
        statsContainer.innerHTML = `
          <div class="p-4 bg-white rounded-lg border border-gray-200">
            <p class="text-sm text-gray-600 mb-1">Total Sales</p>
            <p class="text-2xl font-bold text-gray-900">₱${totalSales.toFixed(2)}</p>
          </div>
          <div class="p-4 bg-white rounded-lg border border-gray-200">
            <p class="text-sm text-gray-600 mb-1">Total Orders</p>
            <p class="text-2xl font-bold text-gray-900">${totalOrders}</p>
          </div>
          <div class="p-4 bg-white rounded-lg border border-gray-200">
            <p class="text-sm text-gray-600 mb-1">Average Order</p>
            <p class="text-2xl font-bold text-gray-900">₱${avgOrder.toFixed(2)}</p>
          </div>
          <div class="p-4 bg-white rounded-lg border border-gray-200">
            <p class="text-sm text-gray-600 mb-1">Delivered</p>
            <p class="text-2xl font-bold text-gray-900">${deliveredOrders}</p>
          </div>
        `;

        // Monthly sales (last 6 months)
        const monthlyMap = {};
        orders.forEach(order => {
          const date = new Date(order.date);
          if (isNaN(date)) return;
          const key = `${date.getFullYear()}-${date.getMonth()}`;
          if (!monthlyMap[key]) {
            monthlyMap[key] = { total: 0, date };
          }
          monthlyMap[key].total += order.total;
        });

        // Build last 24 months including current month
        const months = [];
        const now = new Date();
        for (let i = 23; i >= 0; i--) {
          const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
          const key = `${d.getFullYear()}-${d.getMonth()}`;
          months.push({ key, date: d, total: monthlyMap[key]?.total || 0 });
        }

        const maxTotal = Math.max(...months.map(m => m.total), 0);

        if (maxTotal === 0) {
          chartContainer.innerHTML = '<p class="text-gray-600">No sales data for the past 24 months.</p>';
        } else {
          chartContainer.innerHTML = months
            .map(month => {
              const heightPct = maxTotal ? Math.max(8, (month.total / maxTotal) * 100) : 0;
              const label = month.date.toLocaleString('default', { month: 'short' }) + ' ' + String(month.date.getFullYear()).slice(-2);
              return `
                <div class="flex flex-col items-center gap-2">
                  <div class="w-full bg-gray-100 rounded-lg h-40 flex items-end justify-center p-2">
                    <div class="w-full rounded-md bg-primary" style="height:${heightPct}%;"></div>
                  </div>
                  <span class="text-sm font-semibold text-gray-900">${label}</span>
                  <span class="text-xs text-gray-600">₱${month.total.toFixed(0)}</span>
                </div>
              `;
            })
            .join('');
        }

        // Top items
        const itemTotals = {};
        orders.forEach(order => {
          order.items.forEach(item => {
            itemTotals[item.name] = (itemTotals[item.name] || 0) + item.quantity;
          });
        });
        const topItems = Object.entries(itemTotals)
          .sort((a, b) => b[1] - a[1])
          .slice(0, 5);

        if (topItems.length === 0) {
          topItemsList.innerHTML = '<p class="text-gray-600 text-sm">No items sold yet.</p>';
        } else {
          topItemsList.innerHTML = topItems
            .map(([name, qty]) => `
              <div class="flex items-center justify-between">
                <span class="text-gray-900 font-semibold">${name}</span>
                <span class="text-sm text-gray-600">x${qty}</span>
              </div>
            `)
            .join('');
        }

        // Recent orders
        if (orders.length === 0) {
          recentOrdersList.innerHTML = '<p class="text-gray-600 text-sm">No orders yet.</p>';
        } else {
          recentOrdersList.innerHTML = orders
            .slice(0, 5)
            .map(order => `
              <div class="flex items-center justify-between border border-gray-200 rounded-lg p-3">
                <div>
                  <p class="font-semibold text-gray-900">Order #${order.id}</p>
                  <p class="text-xs text-gray-600">${order.date}</p>
                </div>
                <div class="text-right">
                  <p class="text-sm font-semibold text-gray-900">₱${order.total.toFixed(2)}</p>
                  <p class="text-xs capitalize text-gray-600">${order.status}</p>
                </div>
              </div>
            `)
            .join('');
        }
      }
