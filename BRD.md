# Business Requirements Document (BRD)
# Professional Carpenter & Furniture Showcase Website

**Document type:** Business Requirements Document  
**Website type:** Static website / Product showcase  
**Primary conversion channel:** WhatsApp  
**Supported languages:** Arabic and English  
**Supported themes:** Light and Dark  

---

## 1. Project Overview

### 1.1 Objective

Build a modern, professional, visually attractive website for a carpenter and furniture business.

The website will act as a digital showroom where visitors can:

- Explore furniture and carpentry products.
- Browse products by category.
- View professional product images.
- Read product descriptions and available specifications.
- Contact the carpenter through WhatsApp to ask about products, prices, customization, or custom orders.

The website should communicate quality, craftsmanship, trust, and professionalism. Its primary purpose is to generate customer inquiries rather than process online purchases.

### 1.2 Business Information

| Field | Value |
|---|---|
| Business type | Carpentry and furniture |
| Website type | Static showcase / product catalog |
| WhatsApp number | +201115497392 |
| WhatsApp international format | 201115497392 |
| Backend | Not required |
| Database | Not required |
| Online payments | Not required |

### 1.3 Main Business Goal

Establish a professional online presence that showcases the business's products, builds customer confidence, and converts website visitors into WhatsApp inquiries.

---

## 2. Project Scope

### 2.1 In Scope

- Professional, responsive website.
- Home page with an attractive hero section.
- Product catalog and product categories.
- Product details pages or views.
- Professional AI-generated illustrative product images.
- WhatsApp inquiry integration.
- About Us section.
- Contact section.
- Arabic and English language support.
- Automatic device-language detection.
- Manual language switching.
- Right-to-left (RTL) and left-to-right (LTR) layouts.
- Light and Dark themes.
- Automatic device-theme detection.
- Manual theme switching.
- Basic SEO and performance optimization.
- Static product and category data.

### 2.2 Out of Scope

- Backend development.
- Database integration.
- User registration and authentication.
- Shopping cart.
- Online checkout and payments.
- Order management.
- Admin dashboard.
- Server-side APIs.
- React, Angular, Vue, or other frontend frameworks.
- Customer accounts or order history.

### 2.3 Important Operating Constraint

This is a frontend-only static website. Product information, translations, and website content will be maintained by editing static files and assets. No content-management dashboard is required.

The website may use JavaScript in the browser for interactions, filtering, rendering product information, localization, and theme preferences. It must not require a custom backend.

---

## 3. Technology Requirements

Use a lightweight, maintainable frontend architecture.

### 3.1 Recommended Technologies

| Technology | Purpose |
|---|---|
| HTML5 | Website structure |
| Tailwind CSS | Styling and responsive layouts |
| Vanilla JavaScript | Interactions and dynamic UI |
| SCSS (optional) | Custom styling where useful |
| Lucide Icons | Consistent interface icons |
| Google Fonts or locally hosted fonts | Typography |
| Static JSON or JavaScript data modules | Product, category, and translation data |
| Local assets | Product and website images |

### 3.2 Technical Guidelines

- Use plain HTML, CSS/Tailwind, and Vanilla JavaScript.
- Do not use React, Angular, Vue, or another frontend framework.
- Do not introduce a backend, database, or server-side API.
- Organize the project into maintainable pages, components, styles, data, and assets.
- Keep product information separate from presentation.
- Centralize WhatsApp configuration.
- Centralize language and theme preferences.
- Use reusable UI components or rendering functions where appropriate.
- Keep dependencies minimal.
- Ensure the website can be deployed to static hosting.

### 3.3 Tailwind CSS

Tailwind CSS is recommended for responsive styling and design consistency.

- Enable class-based dark mode.
- Use centralized design tokens or CSS variables for colors.
- Use responsive utility classes consistently.
- Use logical CSS properties where appropriate to support RTL and LTR.
- Avoid scattering hardcoded colors throughout components.

---

## 4. Website Structure

The website should include these main pages or sections:

1. Home.
2. Products.
3. Product Details.
4. About Us.
5. Contact Us.

The navigation must be simple, elegant, responsive, and consistent across the website.

The implementation may use separate static HTML pages or a lightweight single-page navigation approach, provided it remains framework-free and works on static hosting.

---

## 5. Functional Requirements

### 5.1 Home Page

The home page is the most important page and must create a strong first impression.

#### Hero Section

Include:

- Large, high-quality furniture or interior image.
- Professional headline introducing the business.
- Short description emphasizing craftsmanship and quality.
- Primary CTA: Explore Our Products.
- Secondary CTA: Contact Us on WhatsApp.

Suggested English headline:

> Crafting Quality. Designing Comfort.

Suggested English description:

> Discover beautifully crafted furniture designed with attention to detail, quality materials, and exceptional craftsmanship.

Provide natural Arabic equivalents rather than literal word-for-word translations.

#### Additional Home Page Sections

- Featured Products.
- Product Categories.
- Why Choose Us?
- Our Craftsmanship.
- Business highlights based only on verified information.
- Prominent WhatsApp contact CTA.
- Professional footer.

Do not add fabricated testimonials, ratings, certifications, awards, or business-history claims.

### 5.2 Product Catalog

Display products in a modern, responsive grid.

Each product card should contain:

- Product image.
- Product name.
- Product category.
- Short description.
- Optional price or "Contact for Price".
- View Details action.
- WhatsApp Inquiry action.

#### Catalog Features

- Filter products by category.
- Search products by name.
- Responsive product grid.
- Consistent image aspect ratios and card layouts.
- Subtle hover effects and transitions.
- Clear empty state when no products match the search or filters.

### 5.3 Product Categories

The website should support categories such as:

- Bedrooms.
- Living Rooms.
- Dining Rooms.
- Kitchens.
- Wardrobes.
- Doors.
- Office Furniture.
- Custom Furniture.

Category names must be available in both Arabic and English.

Categories should be configurable through static data files. Display only categories that contain products, unless a deliberate design decision is made to show empty categories.

### 5.4 Product Details

Each product must have a dedicated details page or a dynamically rendered product details view.

Display the following information when available:

- Main product image.
- Additional product images.
- Product name.
- Category.
- Detailed description.
- Dimensions.
- Materials.
- Available colors and finishes.
- Customization options.
- Price or "Contact for Price".
- WhatsApp inquiry button.
- Related products.

Do not invent product specifications, materials, prices, availability, or customization options. Display only information supplied in the product data. Hide optional fields when no value is available.

### 5.5 WhatsApp Integration

WhatsApp is the primary customer communication channel.

Use the following base URL:

`https://wa.me/201115497392`

All inquiry buttons must open WhatsApp with an appropriate pre-filled message.

Example English message:

> Hello, I'm interested in the [Product Name]. Could you please provide more details and pricing?

Provide an equivalent natural Arabic message.

Product inquiry messages must include the relevant product name in the currently selected website language.

Use URL encoding for the message, for example with `encodeURIComponent()`.

#### Required WhatsApp Entry Points

- Header WhatsApp button.
- Hero section CTA.
- Product card inquiry button.
- Product details inquiry button.
- Floating WhatsApp button.
- Contact Us section.

#### WhatsApp Behavior

- Open WhatsApp in a new tab or through the appropriate WhatsApp application link.
- Use the configured business number consistently.
- Ensure the generated message is encoded correctly.
- Do not require a form submission or backend request.
- Keep the WhatsApp number in one central configuration file so it can be changed easily.

### 5.6 About Us

Create a professional section that can communicate:

- Business introduction.
- Experience in carpentry and furniture manufacturing, if provided.
- Attention to detail.
- Quality of workmanship.
- Custom furniture capabilities, if offered.
- Commitment to customer satisfaction.

Use clearly marked editable placeholder content until the actual business information is supplied. Do not present placeholder claims as verified facts.

### 5.7 Contact Us

Display:

- WhatsApp contact number.
- WhatsApp CTA.
- Brief contact invitation.
- Other contact information only when supplied by the business.

Do not invent a physical address, email address, business hours, or social media accounts.

---

## 6. AI Product Image Generation Requirements

This is a critical visual requirement. The website should look like a professional furniture brand, not a basic product listing.

### 6.1 Image Generation

Generate professional illustrative product images using AI image-generation capabilities available in the development environment.

Generate:

- A professional hero image.
- Category images.
- A dedicated image for each sample product.
- Additional product-detail images where useful.

### 6.2 Image Quality Guidelines

Images should:

- Look like professional commercial furniture photography.
- Show realistic materials and textures.
- Use professional lighting and composition.
- Have clean, attractive backgrounds.
- Highlight product details.
- Maintain realistic dimensions and proportions.
- Have a premium furniture catalog appearance.
- Avoid watermarks, text, logos, and unnecessary decorations.

### 6.3 Consistent Visual Style

Use a consistent visual direction across generated images.

Recommended styles:

1. Luxury furniture photography.
2. Modern minimalist interior photography.
3. Professional studio product photography.
4. Warm natural lighting.
5. High-end architectural interior photography.

### 6.4 Image Management

- Use descriptive image filenames.
- Optimize image sizes for web delivery.
- Prefer WebP where supported.
- Lazy-load images below the initial viewport.
- Add meaningful alt text in both languages where appropriate.
- Use consistent image dimensions or aspect ratios within each UI context.

### 6.5 Accuracy and Customer Trust

AI-generated images are illustrative unless they are verified photographs of the actual products manufactured by the business.

Do not imply that an AI-generated image depicts an actual completed customer project or an exact available product. If actual product photos become available, they should replace illustrative images.

---

## 7. Language and Localization Requirements

### 7.1 Supported Languages

The website must support exactly two languages:

- Arabic (`ar`).
- English (`en`).

Do not introduce additional languages.

### 7.2 Automatic Device-Language Detection

On the first visit, detect the visitor's preferred browser/device language using:

- `navigator.language`.
- `navigator.languages`.

Expected behavior:

1. If the detected language is Arabic, including regional variants such as `ar-EG`, display Arabic.
2. If the detected language is English, including regional variants such as `en-US` or `en-GB`, display English.
3. If the device language is neither Arabic nor English, default to English.
4. Arabic must use RTL direction.
5. English must use LTR direction.

When multiple preferred languages are provided by the browser, inspect them in preference order and select the first supported language. If none is supported, use English.

### 7.3 Manual Language Switching

Although language is detected automatically, users must be able to switch languages manually.

Requirements:

- Add a clear language switcher in the website header.
- Switching language must update visible content immediately without a full-page reload where practical.
- Preserve the current page and selected product when switching languages.
- Update all translated content.
- Update text direction and layout.
- Persist the manual language preference using `localStorage`.
- On subsequent visits, use the saved manual preference instead of the device language.
- Provide an option to return to automatic device-language detection.

Recommended preference behavior:

- `languagePreference = "system"`: detect the device language.
- `languagePreference = "ar"`: always use Arabic.
- `languagePreference = "en"`: always use English.

The effective language should be derived from the preference. Do not overwrite a manual preference with the detected device language.

### 7.4 Translation Management

Keep Arabic and English translations in separate, centralized static files.

All visible text must be translated, including:

- Navigation.
- Product categories.
- Product names and descriptions.
- Buttons and CTAs.
- Labels and messages.
- Empty states.
- Error messages.
- Footer content.
- About and Contact content.
- Product specifications.
- WhatsApp pre-filled messages.
- SEO metadata.

Additional requirements:

- Do not hardcode translated UI text directly into individual HTML components or rendering functions.
- Use natural, business-appropriate Arabic and English.
- Ensure Arabic typography and spacing are visually optimized.
- Ensure product data supports localized names and descriptions.
- Ensure document language metadata is updated when the language changes.

### 7.5 RTL and LTR Support

For Arabic:

- Set the document direction to `rtl`.
- Set the document language to `ar`.
- Ensure navigation, alignment, icons, spacing, and layouts work correctly in RTL.
- Avoid layouts that assume left-to-right direction.

For English:

- Set the document direction to `ltr`.
- Set the document language to `en`.
- Ensure the layout returns correctly to LTR.

Prefer CSS logical properties such as `margin-inline-start`, `padding-inline-end`, and `text-align: start` where appropriate.

---

## 8. Theme Requirements: Light and Dark Mode

### 8.1 Supported Themes

The website must support exactly two visual themes:

- Light Mode.
- Dark Mode.

### 8.2 Automatic Device-Theme Detection

On the first visit, detect the visitor's operating system or browser theme preference using:

`window.matchMedia('(prefers-color-scheme: dark)')`

Expected behavior:

- If the device prefers dark mode, initially display Dark Mode.
- If the device prefers light mode, initially display Light Mode.

### 8.3 Manual Theme Switching

Add a theme switcher in the website header.

Requirements:

- Provide a clear toggle between Light and Dark modes.
- Use appropriate Sun and Moon icons.
- Apply theme changes immediately without reloading.
- Persist the manual theme preference using `localStorage`.
- On subsequent visits, respect the saved manual preference instead of the device preference.
- Provide an option to return to system theme detection.

Recommended preference behavior:

- `themePreference = "system"`: follow the device theme.
- `themePreference = "light"`: always use Light Mode.
- `themePreference = "dark"`: always use Dark Mode.

The effective theme should be derived from the preference. Do not overwrite a manual preference with the detected device theme.

### 8.4 Light Theme Design

Recommended characteristics:

- Warm off-white backgrounds.
- Cream and beige surfaces.
- Dark charcoal text.
- Warm brown primary colors.
- Subtle borders and shadows.

### 8.5 Dark Theme Design

Recommended characteristics:

- Deep charcoal or warm dark-brown backgrounds.
- Slightly lighter surfaces for cards.
- Soft white text.
- Muted bronze or gold accents.
- Comfortable contrast without excessive brightness.

### 8.6 Theme Implementation

- Use Tailwind CSS class-based dark mode.
- Use CSS variables or centralized design tokens for theme colors.
- Avoid hardcoded colors inside individual components.
- Ensure product images remain visually appealing in both themes.
- Ensure icons, borders, dropdowns, navigation, cards, and buttons adapt correctly.
- Ensure all pages and sections support both themes.
- Avoid a flash of the incorrect theme during initial page loading.

### 8.7 Combined Language and Theme Behavior

Language and theme preferences must operate independently.

Examples:

- Arabic users can select Light or Dark Mode.
- English users can select Light or Dark Mode.
- Switching language must not reset the selected theme.
- Switching theme must not reset the selected language.
- Both preferences must persist independently across visits.

The website must support all four combinations:

1. Arabic + Light.
2. Arabic + Dark.
3. English + Light.
4. English + Dark.

---

## 9. Static Data Structure

Products and categories must be maintained using static JSON files or JavaScript data modules.

### 9.1 Example Product Structure

```json
{
  "id": "product-001",
  "slug": "modern-wooden-bedroom",
  "category": "bedrooms",
  "name": {
    "en": "Modern Wooden Bedroom",
    "ar": "غرفة نوم خشبية مودرن"
  },
  "shortDescription": {
    "en": "Elegant modern bedroom furniture.",
    "ar": "أثاث غرفة نوم عصري وأنيق."
  },
  "description": {
    "en": "A professionally designed bedroom set.",
    "ar": "مجموعة غرفة نوم بتصميم احترافي."
  },
  "price": null,
  "priceLabel": {
    "en": "Contact for Price",
    "ar": "السعر عند التواصل"
  },
  "images": [
    "assets/images/products/bedroom-001.webp",
    "assets/images/products/bedroom-001-detail.webp"
  ],
  "featured": true,
  "specifications": {
    "material": null,
    "dimensions": null,
    "colors": []
  }
}
```

The Arabic text above is sample content and should be reviewed before publication.

### 9.2 Data Guidelines

- Keep product data separate from UI code.
- Support Arabic and English values for all customer-facing product text.
- Keep image paths in product data.
- Allow optional specifications to be omitted.
- Use stable product IDs and slugs.
- Clearly identify sample products and sample content.
- Do not invent real business information.

### 9.3 Example Central Configuration

Keep shared configuration in one place, including:

- WhatsApp business number.
- Default language.
- Supported languages.
- Default theme preference.
- Supported themes.
- Asset paths, where useful.

---

## 10. Non-Functional Requirements

### 10.1 Performance

- Fast initial page loading.
- Optimized image sizes and formats.
- Lazy loading for images below the fold.
- Minified production CSS and JavaScript.
- Avoid unnecessary JavaScript dependencies.
- Avoid layout shifts where practical.
- Keep the website usable on slower mobile connections.

### 10.2 SEO

- Meaningful page titles and meta descriptions in Arabic and English.
- Semantic HTML.
- Descriptive image alt attributes.
- Open Graph metadata.
- Search-engine-friendly page URLs where practical.
- Correct document language and direction.
- Appropriate localized metadata when switching languages.

### 10.3 Accessibility

- Proper heading hierarchy.
- Accessible navigation.
- Keyboard-friendly interactions.
- Sufficient color contrast in both themes.
- Descriptive button labels.
- Visible focus indicators.
- Accessible language and theme controls.
- Appropriate text alternatives for meaningful images.

### 10.4 Maintainability

- Clear folder structure.
- Reusable UI components or rendering functions.
- Centralized WhatsApp configuration.
- Centralized product and category data.
- Centralized translations.
- Centralized theme tokens.
- Easy replacement of product images and descriptions.
- Clear README documentation.

### 10.5 Browser Compatibility

Test the website on current versions of major browsers, including:

- Google Chrome.
- Microsoft Edge.
- Mozilla Firefox.
- Safari where available.

---

## 11. Suggested Project Structure

```text
carpenter-website/
│
├── index.html
├── products.html
├── product-details.html
├── about.html
├── contact.html
│
├── assets/
│   ├── images/
│   │   ├── hero/
│   │   ├── categories/
│   │   └── products/
│   │
│   ├── fonts/
│   └── icons/
│
├── css/
│   ├── styles.css
│   └── tailwind.css
│
├── js/
│   ├── config.js
│   ├── data/
│   │   ├── products.js
│   │   └── categories.js
│   ├── i18n/
│   │   ├── en.js
│   │   └── ar.js
│   ├── components/
│   ├── pages/
│   ├── preferences/
│   │   ├── language.js
│   │   └── theme.js
│   ├── whatsapp.js
│   └── main.js
│
├── README.md
└── package.json
```

This is a suggested structure, not a mandatory one. Claude Code may adjust it if a simpler or more appropriate static architecture is identified.

If a build tool is used for Tailwind CSS or asset optimization, it must not introduce a frontend framework or backend requirement. The final output must remain a static website.

---

## 12. Acceptance Criteria

### 12.1 Website and Product Catalog

- [ ] A professional home page is implemented.
- [ ] A responsive product catalog is available.
- [ ] Products are displayed using static data.
- [ ] Product categories and filtering work correctly.
- [ ] Product search works correctly.
- [ ] Product details are displayed correctly.
- [ ] Related products are displayed where applicable.
- [ ] Empty states are handled correctly.
- [ ] About Us and Contact Us sections are implemented.

### 12.2 Images

- [ ] A professional hero image is included.
- [ ] Category images are included.
- [ ] Product images are generated or supplied for sample products.
- [ ] Images have consistent visual quality.
- [ ] Images are optimized for web performance.
- [ ] Meaningful images have appropriate alt text.
- [ ] AI-generated illustrative images are not misrepresented as verified real projects.

### 12.3 WhatsApp

- [ ] All WhatsApp inquiry buttons work correctly.
- [ ] All inquiry links use `201115497392`.
- [ ] Product inquiry messages include the relevant product name.
- [ ] Arabic and English messages are supported.
- [ ] Messages are URL-encoded correctly.
- [ ] The floating WhatsApp button works correctly.

### 12.4 Language

- [ ] Exactly Arabic and English are supported.
- [ ] Device language is detected automatically on the first visit.
- [ ] Arabic regional locales are recognized as Arabic.
- [ ] English regional locales are recognized as English.
- [ ] Unsupported device languages default to English.
- [ ] Arabic displays using RTL layout.
- [ ] English displays using LTR layout.
- [ ] Manual language switching works.
- [ ] Manual language preference persists across visits.
- [ ] Users can return to automatic device-language detection.
- [ ] All customer-facing content is translated.
- [ ] Switching language preserves the current page and product.

### 12.5 Theme

- [ ] Exactly Light and Dark themes are supported.
- [ ] Device theme preference is detected automatically on the first visit.
- [ ] Manual theme switching works.
- [ ] Manual theme preference persists across visits.
- [ ] Users can return to system theme detection.
- [ ] All components support both themes.
- [ ] No incorrect theme flash occurs during page initialization.

### 12.6 Combined Preferences

- [ ] Arabic + Light works correctly.
- [ ] Arabic + Dark works correctly.
- [ ] English + Light works correctly.
- [ ] English + Dark works correctly.
- [ ] Language and theme preferences are stored independently.
- [ ] Changing one preference does not reset the other.

### 12.7 Technical and Deployment

- [ ] No backend or database is required.
- [ ] No React, Angular, Vue, or other frontend framework is used.
- [ ] The website works as a static website.
- [ ] Navigation and interactive elements work correctly.
- [ ] Responsive behavior is tested on mobile, tablet, and desktop.
- [ ] SEO metadata is configured.
- [ ] A README explains setup, content updates, and deployment.

---

## 13. Instructions to Claude Code

Treat this document as the primary business requirements specification.

### 13.1 Before Implementation

1. Analyze all requirements.
2. Propose a simple static website architecture.
3. Define the page structure and navigation.
4. Define the visual identity and design system.
5. Plan the product and category data structure.
6. Plan the AI image-generation strategy.
7. Plan localization and RTL/LTR handling.
8. Plan independent language and theme preference management.
9. Identify missing business information and use clearly marked placeholders.
10. Present the implementation plan before starting major implementation work.

### 13.2 During Implementation

1. Prioritize visual quality and user experience.
2. Use Tailwind CSS for responsive styling.
3. Use Vanilla JavaScript for interactions.
4. Generate professional product images rather than using unrelated random stock images.
5. Maintain a consistent visual identity.
6. Implement functional WhatsApp integration.
7. Keep products, translations, and configuration in centralized static files.
8. Implement automatic device-language detection and manual language selection.
9. Implement automatic device-theme detection and manual theme selection.
10. Ensure language and theme preferences work independently.
11. Test all four language/theme combinations.
12. Avoid unnecessary dependencies and frameworks.
13. Do not introduce backend functionality.
14. Do not use fake reviews, certifications, awards, or business claims.
15. Ensure every visible button and link has a working action.
16. Ensure the website is deployable to static hosting.

### 13.3 Final Deliverables

- Complete static website source code.
- Professional responsive UI.
- AI-generated illustrative website and product images.
- Static product and category data.
- Arabic and English translations.
- Functional WhatsApp inquiry integration.
- Automatic and manual language selection.
- RTL and LTR layouts.
- Light and Dark themes.
- Automatic and manual theme selection.
- README with setup, content-update, and deployment instructions.

### 13.4 Final Design Expectation

The result should look like a premium, established furniture and interior design brand rather than a simple carpenter portfolio or generic product catalog.

Prioritize:

- Visual storytelling.
- Professional product photography.
- Elegant typography.
- Consistent branding.
- Simple navigation.
- Excellent mobile experience.
- Trust and clarity.
- Converting website visitors into WhatsApp inquiries.

The final website must be polished, complete, responsive, and functional. Do not stop at a wireframe or a basic prototype.
