/* Copyright (c) 2026 Cream N Sugar, Hardoi. All rights reserved. See LICENSE. */
/* Cream N Sugar — menu & photos, shared by index.html and menu.html.
   Edit prices here once and both pages update.

   Dish format: ["Name", price]  or  ["Name", price, "images/photo.jpg"] to show a real photo. */

/* Photos from the Cream N Sugar Google Maps listing.
   To use your own files instead, replace an id with a path like "images/hero.jpg". */
const PHOTO_IDS = {
  interior1:   "ANWiy9Qzg0mYublUnOe1OKmgyvHBihfKOGSvCwFvdmiD9RG1Zl6DbL4IscVBZmUTX_kOtlPQf1j_qxgjFwNDsaxa7vwP6CfQ_0uRAAC8i2uBS8MK_7wdKiYJ_-FOtnegNBi-Ae504Zefzw",
  mojito:      "ANWiy9QBAxwyLLtyeHFbtP-SGkfLea4J_uIUQOSD9aP46apTGKq7nYOedb41cmiI74_VnFWywOoYwHfWd_q4bP_Rou7Ka5PwPVMJFCcCNoeZuwETP6p9bjHOJoGkwJhnPD6y3abAfOHUecQazsCi",
  pizzaPasta:  "ANWiy9TWMUkd7-f4saXlo72cSA2E3uhceVzfcqu7Tnj-dMWxO8XZowc0le7mSPeVaa8U82GkTCTT3O9NVa_Q8yYZzhJnTrqHbX6h9xZ16YMNshCFo7WZzaOZ69aDNYML8mVa7Gj7drad",
  pizzaCoffee: "ANWiy9RWaZmt7sltRE0y0L87KauDqxmtPaXGntmJ048ylXUR0Vv655GhT9mSc2j-9THRwL74syx76wCmx04GEsq6Aesp4DkdJ5jriDooj2McZsu-xDsmMBAHhLmEOZRz5xREEBF9CA2lnmX9GSXy",
  coldCoffee:  "ANWiy9RMLsdkYcBa7uXgIgPoHo5g7NFWSmo4C8-twHCuEkIM9Tgjd5NNy9UqJtErBfnkLs8eNlH9lHMreG1LFQVSmgAgi-X_Td2-fq9mnUMJV_5waVN20bbN4ZMdDpe5tSOrU2ZmX5c0fpLIvZM",
  interior2:   "ANWiy9TXahQatE_whqcj91jAvSHxncvk7QpoaAub2jgFe6-MbCLvlNWy71UGYQAw0aZgT9hEn74rsJMOx3eZutw_Yc4MlDBeA1fAHbzKqxR0yXydAIt9WBpnwNn1Bb0_Jmd5G80f5dS1",
  momosShake:  "ANWiy9QkFlcvhtYZwawOjEwEpBB7oJRN4jnzNOkJw7FGAvKUbLg5iYPpJu2-MmwI-AL2uN8VBLy8xLwFTLUf7V2_YKNEJBO0lAEuNCIsls6QPsQeQGVZLAOREvsvHX14SjmAwwKcPaP3YQ",
  noodles:     "ANWiy9RE4eq0KwCreXlsUP3QJsGBwg6KQEkS34PYRhmqwZFOULnP4PO5avIG4oJW6wSSMmAVVsqcnA4IeU7t-HFpvaRV5y2JLfQHmLsCKYrsRpitdr8Nc5AWUOynHfgqQS150d66kgr3",
  spread:      "ANWiy9QwpianBjZvArt4LaT5UVXdeTGFXiQMe-_ZwRhwpQBnDrIfBiYI1Zjesh13b4tc5E2Ga1uyfHrK0Q5oGxCypnUAkzp8zZ4hATOOpue6fbu8dVtBPIscK5vaOfVSacPswLnJx5bDapehckuR"
};
function photo(key, w = 1400) {
  const id = PHOTO_IDS[key];
  if (!id) return "";
  return id.includes("/") ? id : "https://lh3.googleusercontent.com/gps-cs-s/" + id + "=w" + w;
}

/* MENU-START */
const MENU = [
  {"tag": "Coffee & Tea", "icon": "i-cup", "tint": "#e3cdb0", "photo": "coldCoffee", "line": "Hot cups and tall cold glasses.", "cats": {
    "Hot": [["Regular Coffee",60], ["Black Coffee",50], ["Cappuccino Coffee",80], ["Mocha Coffee",70], ["Chocolate Espresso",90], ["Regular Tea",15], ["Masala Tea",20]],
    "Cold Coffee": [["Regular Cold Coffee",99], ["Café Mocha",90], ["Oreo Cold Coffee",99]]
  }},
  {"tag": "Shakes & Mocktails", "icon": "i-glass", "tint": "#cfe3d6", "photo": "mojito", "line": "Thick shakes and fizzy coolers.", "cats": {
    "Shakes": [["Strawberry Shake",120], ["Chocolate Shake",150], ["Mango Shake",100], ["Butterscotch Shake",150], ["Pineapple Shake",150]],
    "Mocktails": [["Fresh Lime",99], ["Green Apple",99], ["Mango Mojito",99], ["Mint Mojito",99], ["Mint Lemonade",99], ["Blue Ice",99], ["Watermelon",99], ["CNS (3 Flavoured)",120]]
  }},
  {"tag": "Pizza & Pasta", "icon": "i-slice", "tint": "#f0d2b4", "photo": "pizzaCoffee", "line": "Cheesy, saucy, straight from the oven.", "cats": {
    "Pizza": [["Mini Cheese Bread Pizza",130], ["Margherita Pizza",180], ["Simple Veg Pizza",220], ["Onion Pizza",220], ["Triple Tango Pizza",280], ["Cheese n Corn Pizza",280], ["Baby Corn Pizza",299], ["Veggie Supreme Pizza",299], ["Paneer Tikka Pizza",299], ["Farm House Pizza",299]],
    "Pasta": [["Indian Style Pasta",150], ["Red Sauce Pasta",160], ["White Sauce Pasta",170], ["Cheese Pasta",199]],
    "Macaroni": [["Veg Macaroni",80], ["Paneer Macaroni",99], ["Cheese Macaroni",110]]
  }},
  {"tag": "Sandwiches & Burgers", "icon": "i-sandwich", "tint": "#eedcb8", "line": "Grilled, stacked and loaded.", "cats": {
    "Sandwich": [["Aloo Sandwich",99], ["Veg Sandwich",99], ["Grill Sandwich",99], ["Cheese Corn Sandwich",130], ["Paneer Sandwich",150]],
    "Burger": [["Aloo Tikki Burger",99], ["Paneer Burger",120], ["Cheese Burger",120]]
  }},
  {"tag": "Momos & Rolls", "icon": "i-dumpling", "tint": "#efe4d4", "photo": "momosShake", "line": "Steamed, fried, rolled up.", "cats": {
    "Momos": [["Veg Momo (Steam)",99], ["Veg Momo (Fried)",99], ["Pan Fried Momo",99], ["Manchurian Momo",80], ["Crispy Veg Momo",110], ["Paneer Momo (Steam)",110], ["Paneer Momo (Fried)",120], ["Cheese Ball",130]],
    "Rolls": [["Veg Roll",99], ["Paneer Roll",110], ["Soya Chaap Roll",99], ["Paneer Tikka Roll",110], ["Paneer Kathi Roll",110], ["Chilli Paneer Roll",110], ["Veg Spring Roll",99]]
  }},
  {"tag": "South Indian", "icon": "i-plate", "tint": "#f1dca6", "line": "Crisp dosas and soft idlis.", "cats": {
    "South Indian": [["Paper Dosa",99], ["Masala Dosa",99], ["Butter Masala Dosa",110], ["Paneer Masala Dosa",120], ["Idli Sambhar",99], ["Jini Dosa",140], ["Masala Pav Bhaji",100]]
  }},
  {"tag": "Chinese", "icon": "i-bowl", "tint": "#ecc9a8", "photo": "noodles", "line": "Wok-tossed and full of fire.", "cats": {
    "Chinese Special": [["Veg Manchurian (Dry)",150], ["Veg Manchurian (Gravy)",160], ["Chilli Paneer (Dry)",180], ["Chilli Paneer (Gravy)",190], ["Paneer Manchurian (Dry)",180], ["Paneer Manchurian (Gravy)",190]],
    "Noodles": [["Chowmein",120], ["Hakka Noodles",150], ["Veg Noodles",160], ["Chilli Garlic Noodles",160], ["Paneer Noodles",180], ["Chop Suey",200]],
    "Fried Rice & Bowls": [["Veg Fried Rice",99], ["Schezwan Rice",110], ["Mushroom Rice",130], ["Veggie Paneer Rice",150], ["Manchurian Bowl",170], ["Chilli Paneer Bowl",180], ["Sambhar Bowl",150]],
    "Soup": [["Hot n Sour",99], ["Sweet Corn",99], ["Manchow",99], ["Tomato",99]]
  }},
  {"tag": "Snacks", "icon": "i-plate", "tint": "#f2e0b0", "line": "For the in-between hours.", "cats": {
    "Corn": [["Corn Chaat",99], ["Salt n Pepper Corn",140], ["Crispy Corn",199]],
    "French Fries": [["Salted Fries",99], ["Masala Fries",99], ["Chilli Potato",150], ["Honey Chilli Potato",150]],
    "Maggi": [["Masala Maggi",80], ["Soupy Maggi",80], ["Cheese Maggi",99], ["Paneer Maggi",110]],
    "Chola Special": [["Chola Bhatura",99], ["Chola Pulao",140]],
    "Paratha": [["Aloo da Paratha",80], ["Onion Paratha",80], ["Mix Veg Paratha",99], ["Paneer da Paratha",99]]
  }},
  {"tag": "Barbecue & Sizzlers", "icon": "i-flame", "tint": "#e9b99a", "line": "Smoky, charred, sizzling.", "cats": {
    "Barbecue Special": [["Paneer Tikka",170], ["Paneer Malai Tikka",200], ["Mushroom Tandoori",140], ["Soya Malai Chaap",160], ["Soya Masala Chaap",150], ["Tandoori Momo",120]],
    "Sizzlers": [["Chinese Sizzler",260], ["Chilli Paneer Sizzler",280], ["Italian Sizzler",299]]
  }},
  {"tag": "Indian Mains", "icon": "i-pot", "tint": "#e8bf94", "photo": "spread", "line": "Rich curries, dal and fresh breads.", "cats": {
    "Indian Specialities": [["Handi Paneer",299], ["Kadhai Paneer",260], ["Shahi Paneer",299], ["Paneer Butter Masala",310], ["Paneer Do Pyaza",250], ["Matar Paneer",250], ["Punjabi Paneer",299], ["Mushroom Masala",260], ["Matar Mushroom",250], ["Dum Aloo Kashmiri",260], ["Dum Aloo Stuffed",290], ["Malai Kofta",260], ["Veg Kofta",240], ["Mix Veg",199], ["Jeera Aloo",180], ["Punjabi Dal Tadka",250], ["Dal Makhani",260], ["Dal Fry",220]],
    "Rice & Curd": [["Plain Rice",150], ["Jeera Rice",160], ["Matar Pulao",210], ["Boondi Raita",120], ["Mix Veg Raita",140], ["Fruit Raita",199], ["Simple Curd",99]],
    "Breads": [["Tandoori Roti (Plain)",30], ["Tandoori Roti (Butter)",35], ["Naan (Plain)",40], ["Naan (Butter)",50], ["Missi Roti",40], ["Garlic Naan",60]]
  }},
  {"tag": "Test", "icon": "i-plate", "tint": "#efe4d4", "line": "asdas", "cats": {
    "Dishes": [["asdas",1500]]
  }}
];
/* MENU-END */
