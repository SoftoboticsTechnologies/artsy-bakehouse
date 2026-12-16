/* ------------------------------------------------------------------
   Artsy Bakehouse: site settings. Change things here, once.
   ------------------------------------------------------------------ */

// WhatsApp number that receives every order: country code + number, digits only.
const WHATSAPP_NUMBER = "919900833416";

// Contact details used in the header, menu and footer of every page.
// (The Contact page and the JSON-LD blocks in the HTML repeat some of these.)
const STORE = {
  name: "Artsy Bakehouse",
  phone: "+91 9900833416",
  email: "madhumitam416@gmail.com",
  address: ["1st Main, 175 Vinayaka Layout", "Parappana Agrahara", "Bangalore 560068"],
  maps: "https://maps.google.com/?q=Artsy+Bakehouse+1st+Main+175+Vinayaka+Layout+Parappana+Agrahara+Bangalore",
  facebook: "https://www.facebook.com/share/p/1EJHnRy5vi/",
  instagram: "https://www.instagram.com/artsy_bakehouse"
};

// Bottom bar under the footer on every page. The company name comes from STORE.name.
const FOOTER_BAR = {
  cookieButton: true, // false hides the "Cookie settings" button and the divider
  poweredBy: "Powered by",
  poweredUrl: "https://www.dripfunnel.com/in/",
  poweredLogo: "assets/dripfunnel/dripfunnel-white-logo.png"
};

// How many products the shop shows before "Load more", and how many each click adds.
const PRODUCTS_PER_LOAD = 12;

// Product ids shown on the home page under "Our Products" (the first one gets the large tile).
const HOME_FEATURED = [167, 241, 242, 170];

// How many of the most popular products to show under "Trending Products".
const HOME_TRENDING_COUNT = 8;
