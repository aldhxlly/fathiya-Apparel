FATHIYA APPAREL WEBSITE

HTML
  index.html            Home page
  catalogue.html        Product pages (abayas, hijabs, kids and so on)
CSS
  css/home.css          Look of the home page
  css/catalogue.css     Look of the product pages
JAVASCRIPT
  js/phone-check.js     Decides if a phone gets the scroll animation
  js/home.js            Opening video, scrolling effects, order form
  js/offer.js           New Year coupon
  js/coupon-links.js    Adds the coupon code to WhatsApp messages
  js/catalogue-data.js  Product list: edit this to add or remove items
  js/catalogue.js       Builds the product pages
PICTURES AND VIDEO
  assets/               Keep this folder beside the pages

Keep all the files and folders together. To put the site online, upload
everything in this folder to your web host, with index.html at the top level.

To see it on your computer, open Terminal in this folder and run:
  python3 -m http.server 8090
then go to http://localhost:8090. (Double-clicking index.html also opens it,
but the opening video may not play that way.)

BEFORE GOING LIVE
  - Phone number: every WhatsApp button uses 0722 801 020.
  - Opening hours: add them in index.html (search for OPENING HOURS).
  - Web address: link previews use https://aldhxlly.github.io/fathiya-apparel/
    Change it at the top of index.html and catalogue.html if yours is different.
