function filterItems() {
  var search = document.getElementById("search").value.trim().toLowerCase();
  var category = document.getElementById("category").value;
  var condition = document.getElementById("condition").value;
  var maxPrice = document.getElementById("price").value;
  var items = document.getElementsByClassName("item");
  var count = 0;

  for (var i = 0; i < items.length; i++) {
    var item = items[i];
    var name = item.querySelector("b").textContent.toLowerCase();
    var price = Number(item.querySelector(".item-price").textContent.replace("₱", ""));
    var details = item.querySelector(".small").textContent.split(" · ");
    var matches = true;
    if (!name.includes(search)) matches = false;
    if (category != "" && details[0] != category) matches = false;
    if (condition != "" && details[1] != condition) matches = false;
    if (maxPrice != "" && price > Number(maxPrice)) matches = false;
    item.hidden = !matches;
    if (matches) count++;
  }
  document.getElementById("empty").hidden = count > 0;
}

var filters = document.getElementById("filters");
if (filters) {
  filters.oninput = filterItems;
  filters.onsubmit = function () { return false; };
  filters.onreset = function () { setTimeout(filterItems, 0); };
  filterItems();
}

var teesInput = document.getElementById("tees");
if (teesInput) {
  teesInput.oninput = function () {
    var tees = Math.floor(Number(this.value));
    if (tees < 0) tees = 0;
    if (tees > 100) tees = 100;
    if (this.value != "") this.value = tees;
    document.getElementById("water").textContent = (tees * 3000).toLocaleString("en-US");
  };
}

var contact = document.getElementById("contact-form");
if (contact) {
  contact.onsubmit = function (event) {
    event.preventDefault();
    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;
    var message = document.getElementById("message").value;
    var body = "Name: " + name + "\nEmail: " + email + "\n\n" + message;
    window.location.href = "mailto:kylesopogi25@gmail.com?subject=Second%20Chance%20Inquiry&body=" + encodeURIComponent(body);
  };
}

var menu = document.getElementById("menu");
if (menu && document.body.classList.contains("scroll-home")) {
  var navLinks = document.querySelectorAll(".navbar a[href^='#']");
  for (var i = 0; i < navLinks.length; i++) {
    navLinks[i].onclick = function (event) {
      if (menu.classList.contains("show")) {
        event.preventDefault();
        var hash = this.getAttribute("href");
        menu.addEventListener("hidden.bs.collapse", function () {
          if (location.hash != hash) history.pushState(null, "", hash);
          document.getElementById(hash.substring(1)).scrollIntoView();
        }, { once: true });
        bootstrap.Collapse.getOrCreateInstance(menu, { toggle: false }).hide();
      }
    };
  }
}

var detail = document.getElementById("product-detail");
if (detail) {
  var products = {
    "maroon-zip-hoodie": {"name": "Y2K Red Zip Up Hoodie", "price": "₱550", "meta": "Outerwear · Good · Size M", "info": "Maroon hoodie with a front zipper and embroidery.", "alt": "Maroon zip-up hoodie laid flat on a grey floor"},
    "windowpane-check-jacket": {"name": "Windowpane Check Jacket", "price": "₱650", "meta": "Outerwear · Like new · Size L", "info": "Brown checkered jacket with front pockets and buttons.", "alt": "Brown windowpane-check button jacket laid flat"},
    "white-wide-leg-pants": {"name": "White Wide-Leg Pants", "price": "₱450", "meta": "Bottoms · Like new · Size S", "info": "White wide-leg pants with front pleats.", "alt": "White wide-leg pants laid flat on a grey floor"},
    "green-gothic-print-tee": {"name": "Balenciaga Gothic Print Tee", "price": "₱650", "meta": "Tees · Good · Size XL", "info": "Black oversized shirt with green lettering.", "alt": "Oversized black t-shirt with neon green gothic lettering laid flat"},
    "black-utility-jacket": {"name": "Black Workwear Utility Jacket", "price": "₱600", "meta": "Outerwear · Like new · Size M", "info": "Black zip-up jacket with front pockets.", "alt": "Black utility zip jacket laid flat"},
    "black-lace-ruffle-top": {"name": "Black Lace Ruffle Top", "price": "₱450", "meta": "Dresses & Tops · Good · Size S", "info": "Black top with lace and ruffle details.", "alt": "Black lace-trim top laid flat on a patterned rug"},
    "camo-cargo-shorts": {"name": "Camo Cargo Jorts", "price": "₱350", "meta": "Bottoms · Good · Size M", "info": "Green camo shorts with side pockets.", "alt": "Green camouflage cargo shorts laid flat on a concrete floor"},
    "sequin-tulle-slip-dress": {"name": "Sequin Tulle Slip Dress", "price": "₱520", "meta": "Dresses & Tops · Like new · Size S", "info": "Black dress with thin straps, sequins and a layered skirt.", "alt": "Black sequin and tulle slip dress laid flat"},
    "camo-face-graphic-tee": {"name": "Bathing Ape Graphic Tee", "price": "₱450", "meta": "Tees · Like new · Size L", "info": "Black shirt with a camo face print.", "alt": "Black t-shirt with a large camo face print laid flat"},
    "washed-black-cargo-shorts": {"name": "Washed Black Cargo Jorts", "price": "₱420", "meta": "Bottoms · Like new · Size L", "info": "Faded black denim shorts with cargo pockets.", "alt": "Washed black denim cargo shorts laid flat"},
    "sequin-cami-top": {"name": "Sequin Cami Top", "price": "₱320", "meta": "Dresses & Tops · Like new · Size S", "info": "Black sequin top with thin straps.", "alt": "Black sequin cami top laid flat"},
    "art-cat-graphic-tee": {"name": "MonaLisa RipNDip Graphic Tee", "price": "₱380", "meta": "Tees · Like new · Size L", "info": "Black shirt with a cat artwork print.", "alt": "Black t-shirt with a painting-style cat print laid flat"},
    "yellow-beaded-tank": {"name": "Yellow Beaded Tank", "price": "₱300", "meta": "Dresses & Tops · Good · Size M", "info": "Yellow ribbed tank top with beads around the neckline.", "alt": "Yellow ribbed tank top with beaded neckline laid flat"},
    "raw-indigo-denim-jorts": {"name": "Raw Indigo Denim Jorts", "price": "₱380", "meta": "Bottoms · Good · Size M", "info": "Dark blue denim shorts with a loose fit.", "alt": "Dark indigo denim jorts laid flat"},
    "olive-cargo-pants": {"name": "Olive Cargo Pants", "price": "₱420", "meta": "Bottoms · Good · Size M", "info": "Olive green cargo pants with side pockets.", "alt": "Olive green wide-leg cargo pants laid flat"},
    "red-harrington-jacket": {"name": "Ralph Lauren Red Harrington Jacket", "price": "₱520", "meta": "Outerwear · Good · Size L", "info": "Red zip-up jacket with a collar.", "alt": "Red collared zip jacket laid flat"},
    "faded-denim-cargo-pants": {"name": "Faded Denim Cargo Pants", "price": "₱480", "meta": "Bottoms · Good · Size M", "info": "Faded blue denim pants with cargo pockets.", "alt": "Faded blue denim cargo pants laid flat"},
    "polka-dot-bow-dress": {"name": "Polka Dot Bow Dress", "price": "₱420", "meta": "Dresses & Tops · Good · Size S", "info": "Black and white polka dot dress with a bow.", "alt": "Black and white polka dot dress with a bow laid flat"},
    "flame-graphic-tee": {"name": "Thrasher Flame Graphic Tee", "price": "₱350", "meta": "Tees · Good · Size L", "info": "Black shirt with a red flame print.", "alt": "Black t-shirt with a red flame graphic laid flat"},
    "black-military-style-jacket": {"name": "Y2K Zip Jacket", "price": "₱680", "meta": "Outerwear · Good · Size M", "info": "Black zip-up jacket with shoulder details and zip pockets.", "alt": "Black military-style jacket with epaulettes laid flat"},
    "grey-fleece-hoodie": {"name": "Nike Grey Hoodie", "price": "₱700", "meta": "Outerwear · Good · Size M", "info": "Grey pullover hoodie with zip pockets.", "alt": "Heather grey fleece pullover hoodie laid flat"},
    "cream-ruffle-blouse": {"name": "Cream Ruffle Blouse", "price": "₱260", "meta": "Dresses & Tops · Fair · Size M", "info": "Cream blouse with ruffles and tie straps.", "alt": "Cream ruffled blouse laid flat"},
    "skull-pocket-tee": {"name": "Stussy Skull Tee", "price": "₱330", "meta": "Tees · Good · Size L", "info": "Black shirt with a small white skull print.", "alt": "Black t-shirt with a small white skull print laid flat"},
    "cream-script-logo-tee": {"name": "Stussy Script Cream Tee", "price": "₱300", "meta": "Tees · Fair · Size L", "info": "Cream shirt with a small script print and light yellowing at the collar.", "alt": "Off-white t-shirt with a small script print laid flat"}
  };
  var item = new URLSearchParams(location.search).get("item");
  var product = products[item];
  if (product && product.name) {
    document.getElementById("d-title").textContent = product.name;
    document.getElementById("d-price").textContent = product.price;
    document.getElementById("d-meta").textContent = product.meta;
    document.getElementById("d-info").textContent = product.info;
    document.getElementById("d-photo").src = "images/" + item + ".jpg";
    document.getElementById("d-photo").alt = product.alt;
    document.getElementById("inquire").href = "mailto:kylesopogi25@gmail.com?subject=" + encodeURIComponent("Inquiry: " + product.name);
    detail.hidden = false;
  } else {
    document.getElementById("not-found").hidden = false;
  }
}
