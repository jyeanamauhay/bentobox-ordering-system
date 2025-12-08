# BentoBox Ordering System

The BentoBox Ordering System is a dynamic, role-based web application designed to streamline food ordering and management. Customers can browse menu items, build customized bento boxes, manage their cart, and complete checkout. Staff and administrators have dedicated interfaces for processing orders and managing system data.

## System Overview

The system provides a seamless, interactive user experience supported by search, category filtering, drag-and-drop bento customization, a complete cart system, and a multi-role login workflow. All major operations—menu management, user administration, order handling, and checkout—are integrated within a single browser-based platform.

## Key Features

### Customer Features
- Browse menu items with images, categories, and prices  
- Search and filter menu entries  
- Add items to cart and build custom bento boxes  
- Drag-and-drop item placement into bento slots  
- View real-time cart total and item quantities  
- Checkout with multiple payment methods  
- Receive toast notifications for system actions  
- Access order history (if integrated)

### Staff Features
- Receive and manage customer orders  
- Update preparation and delivery status  
- View incoming order details

### Admin Features
- Add, edit, or remove menu items  
- Manage categories and item visibility  
- Maintain user accounts, roles, and statuses  
- View and monitor system activity

## Technologies Used
- HTML  
- CSS (Tailwind-style utility classes)  
- JavaScript for UI logic, events, and state management  
- LocalStorage for cart persistence  
- GitHub-hosted images and assets  

## System Components

### Menu Module
Displays dynamically generated menu cards with item images, descriptions, and an “Add to Cart” action.

### Bento Builder
Allows customers to create a custom box using drag-and-drop slots, optional extras, and calculated totals.

### Cart Module
Provides quantity control, grouped items, real-time updates, and modal-based checkout access.

### Payment Module
Supports e-wallets, delivery partner payments, and traditional methods. Includes optional card information fields and delivery address entry.

### User Authentication
Includes customer login, staff login, admin login, and OAuth simulation. The interface updates based on user role.

### Notifications
Provides toast-based alerts and a notification panel with “mark all as read” functionality.

### Admin Dashboard
Includes table-based management of menu items and user accounts, with sorting and actions.

## Installation and Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/bentobox-ordering-system.git
