# HMF Chemical Enterprises Website

Simple Chrome-friendly sales and billing website for HMF Chemical Enterprises.

## Features

- Add product items with category, price, stock, description, and image
- Manage a simple product menu/catalog
- Create customer bills with discount and tax
- Show invoice preview before billing
- Save completed invoices in browser storage
- Add payment QR code image
- Send invoice details by SMS link or WhatsApp link
- Print invoice

## How to use

1. Open `index.html` in Google Chrome.
2. Save your business name, phone, address, UPI, and QR code image.
3. Add products and upload product images.
4. Create a bill by adding items to the cart.
5. Complete the billing to save the invoice.
6. Use `Send SMS`, `WhatsApp`, or `Print Invoice`.

## Important note

This version is fully frontend-only and stores data in the browser using `localStorage`.

- SMS uses the browser/mobile `sms:` link.
- WhatsApp opens `wa.me`.
- Real automatic SMS sending with invoice PDF requires a backend and SMS provider such as Twilio, MSG91, or Fast2SMS.
