# ClickDone

ClickDone is a responsive, static storefront for academic and creative services. It uses HTML, CSS, and vanilla JavaScript, with a localStorage cart and category-specific WhatsApp checkout. No backend or payment processing is included. The official catalog source is the five-page Word file in `docs/ClickDone_Menu_Layanan_dan_Daftar_Harga.docx.docx` (the file in the project has a duplicate `.docx` suffix).

## Project files

```text
clickdone/
  index.html
  style.css
  script.js
  README.md
  clickdone-logo.png
  donchie-main.png
  donchie-satset.png
  donchie-admin.png
  donchie-working.png
  donchie-done.png
  docs/ClickDone_Menu_Layanan_dan_Daftar_Harga.docx.docx
```

The supplied PNG files were already in the project root, so the site refers to them there rather than making duplicate image copies. The five supplied Donchie poses are used in the hero, About, How to Order, contact, and order confirmation sections.

## Run locally

Open `index.html` in a modern browser. For a local web server, use VS Code's Live Server extension or run `python -m http.server` in this folder and open the local address it prints. The Google Fonts request requires an internet connection; system sans-serif fonts are used as a fallback.

## Update the catalog and prices

The official Word document is the catalog reference. Its seven categories and 56 service entries are represented in the `categories` and `services` data in `script.js`. Descriptions, numeric prices, units, and “Mulai dari” labels are stored with each service. The four bundles include their listed normal and bundle prices. Conditional rush fees and customer-facing ordering terms are stored in `additionalFees` and `customerTerms`. Internal pre-publication notes are excluded from the website.

## Replace the logo or Donchie images

Replace the PNG file in the project root with another file using the same name to keep the current paths. Preserve transparent backgrounds and image proportions. The page uses `object-fit: contain` for character art and the logo.

## Change admin WhatsApp numbers

Edit `whatsappByCategory` in `script.js`. Keep phone numbers as digits only, with the country code and no plus sign, spaces, or hyphens. Current mapping:

- `writing`, `thesis`, `data`: `6281221656409`
- `ppt`, `design`, `website`: `62895321283030`
- `video`: `6282241763106`

## Add a category or service

Add category metadata to `categories`, then add its services to the `services` array. Use a unique service ID and a category ID that matches the metadata. Add an icon path in the `icon()` helper if the category needs a new icon, and add the category's WhatsApp number to `whatsappByCategory`. Category-specific checkout fields are configured in `detailFields()`. Keep the Word document and this JavaScript catalog aligned when the official menu changes.

## Deploy to Netlify

This is a static site. Drag the project folder into Netlify Drop, or connect the repository in Netlify and set the publish directory to the project root. No build command is required. Before deploying, verify the PNG paths and test the checkout links. Orders are sent only when customers choose a WhatsApp link and press Send; the site does not confirm or process orders or payments.

## Notes

- Cart contents are stored in the visitor's browser using localStorage.
- Customers send task files and references directly in the relevant WhatsApp chat.
- The order subtotal is an estimate; the relevant admin confirms the final quotation.
- Checkout creates one prefilled WhatsApp message per selected admin group, gives each checkout a persistent order code, and leaves all cart tasks in place.
- Customers select which cart tasks to include now; unselected tasks stay in the cart. Each selected task retains its own deadline and brief.
- Returning from order confirmation preserves the active checkout code and entered details. Use “Mulai checkout baru” to create a new code.
- Order codes are local references only and are not proof of payment. Customers must press Send in WhatsApp; the site does not send messages automatically.
