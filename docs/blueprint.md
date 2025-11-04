# **App Name**: QuickBuy

## Core Features:

- Add Vendor Details: Allow admin users to add vendor details via the /api/vendor/add POST endpoint.
- List Products: Retrieve a list of all products from the /api/products GET endpoint.
- Get Product by ID: Retrieve a single product by its ID from the /api/products/:id GET endpoint.
- Create Product: Allow admin users to create a new product via the /api/products POST endpoint (admin only).
- Place Order: Create a new order via the /api/orders POST endpoint.
- User Login: Allow users to login via the /api/login POST endpoint with JWT authentication.
- Shopping Cart: Maintain a shopping cart in the frontend to add/remove products. Persist this in local state

## Style Guidelines:

- Primary color: Indigo (#4B0082) for a sense of trust and security in transactions.
- Background color: Light lavender (#E6E6FA) to complement the primary color while maintaining a clean interface.
- Accent color: Soft gold (#D4AF37) to highlight calls to action such as 'Add to Cart' and important details.
- Headline font: 'Playfair', serif, for an elegant, fashionable feel in titles. Body Font: 'PT Sans', sans-serif, to complement, and for improved readability in main body text.
- Use minimalist, line-style icons for product categories and cart functions.
- Implement a clean, grid-based layout for product listings with clear visual hierarchy.
- Subtle transitions and animations when adding items to the cart or navigating between pages.