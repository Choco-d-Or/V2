// ============================================================
//  CHOCOLATE MENU DATA — edit this file to change the menu.
//
//  TO ADD A NEW CHOCOLATE:
//    1. Put its image file in this folder ("Items").
//    2. Copy one of the item blocks below, paste it into the
//       right category, and change the values.
//
//  TO EDIT ONE CHOCOLATE: change its block only.
//  "en" = English text, "ka" = Georgian text.
// ============================================================

const CATEGORIES = [
  {
    name: { en: "Bonbon collection", ka: "ბონბონების კოლექცია" },
    items: [
      {
        image: "Items/exotica.png",
        name:    { en: "Exotica", ka: "ეგზოტიკა" },
        ingredients: { en: "Dark chocolate, lemon, lime", ka: "შავი შოკოლადი, ლიმონი, ლაიმი" },
        price:   { en: "4.00 GEL", ka: "4.00 ლარი" },
      },
      {
        image: "Items/coffee.png",
        name:    { en: "Coffee", ka: "ყავა" },
        ingredients: { en: "Milk chocolate, coffee caramel, coffee praline", ka: "რძიანი შოკოლადი, ყავის კარამელი, თხილის პრალინე" },
        price:   { en: "4.50 GEL", ka: "4.50 ლარი" },
      },
      {
        image: "Items/raspberry.png",
        name:    { en: "Raspberry", ka: "ჟოლო" },
        ingredients: { en: "Dark chocolate, raspberry crunch, white chocolate ganache", ka: "შავი შოკოლადი, ჟოლოს ხრაშუნა, თეთრი შოკოლადის განაში" },
        price:   { en: "4.50 GEL", ka: "4.50 ლარი" },
      },
      {
        image: "Items/citron.png",
        name:    { en: "Citron", ka: "ციტრონი" },
        ingredients: { en: "Dark chocolate, citrus meringue, vanilla ganache", ka: "შავი შოკოლადი, ციტრუსი მერენგით, ვანილის განაში" },
        price:   { en: "5 GEL", ka: "5 ლარი" },
      },
      {
        image: "Items/canele.png",
        name:    { en: "Canele", ka: "კანელე" },
        ingredients: { en: "Milk chocolate, cinnamon cream, rum ganache", ka: "რძიანი შოკოლადი, დარიჩინის კრემი, რომის განაში" },
        price:   { en: "4.20 GEL", ka: "4.20 ლარი" },
      },
      {
        image: "Items/cocoa.png",
        name:    { en: "Cocoa", ka: "კაკაო" },
        ingredients: { en: "Milk chocolate, salted caramel, hazelnut praline", ka: "რძიანი შოკოლადი, მარილიანი კარამელი, თხილის პრალინე" },
        price:   { en: "4.20 GEL", ka: "4.20 ლარი" },
      },
      {
        image: "Items/maracuja.png",
        name:    { en: "Maracuja", ka: "მარაკუია" },
        ingredients: { en: "Dark chocolate, passion fruit ganache", ka: "შავი შოკოლადი, მარაკუიას განაში" },
        price:   { en: "4.60 GEL", ka: "4.60 ლარი" },
      },
      {
        image: "Items/peanut.png",
        name:    { en: "Peanut", ka: "არაქისი" },
        ingredients: { en: "Milk chocolate, salted caramel, peanut cream", ka: "რძიანი შოკოლადი, მარილიანი კარამელი, არაქისის კრემი" },
        price:   { en: "4.50 GEL", ka: "4.50 ლარი" },
      },
      {
        image: "Items/gianduja.png",
        name:    { en: "Gianduja", ka: "ჯანჯუა" },
        ingredients: { en: "Dark chocolate, pistachio gianduja with milk chocolate", ka: "შავი შოკოლადი, ფისტის ჯანჯუა რძიანი შოკოლადით" },
        price:   { en: "3.80 GEL", ka: "3.80 ლარი" },
      },
      {
        image: "Items/walnut.png",
        name:    { en: "Walnut", ka: "კაკალი" },
        ingredients: { en: "Milk chocolate, walnut praline, lemon", ka: "რძიანი შოკოლადი, ნიგვზის პრალინე, ლიმონი" },
        price:   { en: "5.50 GEL", ka: "5.50 ლარი" },
      },
      {
        image: "Items/cappuccino.png",
        name:    { en: "Cappuccino", ka: "კაპუჩინო" },
        ingredients: { en: "Milk chocolate, white chocolate and Baileys ganache, marshmallow", ka: "რძიანი შოკოლადი, თეთრი შოკოლადის და ბეილისის განაში, მარშმელოუ" },
        price:   { en: "7.00 GEL", ka: "7.00 ლარი" },
      },
      {
        image: "Items/butterfly.png",
        name:    { en: "Butterfly", ka: "პეპელა" },
        ingredients: { en: "White chocolate, raspberry crunch, coconut ganache", ka: "თეთრი შოკოლადი, ჟოლოს ხრაშუნა, ქოქოსის განაში" },
        price:   { en: "4.80 GEL", ka: "4.80 ლარი" },
      },
      {
        image: "Items/toffidor.png",
        name:    { en: "Toffidor", ka: "ტოფიდორი" },
        ingredients: { en: "Milk chocolate, Toffidor caramel, salted caramel", ka: "რძიანი შოკოლადი, ტოფიდორის კარამელი, მარილიანი კარამელი" },
        price:   { en: "4.20 GEL", ka: "4.20 ლარი" },
      },
      {
        image: "Items/coconut.png",
        name:    { en: "Coconut", ka: "ქოქოსი" },
        ingredients: { en: "White chocolate, coconut crunch", ka: "თეთრი შოკოლადი, ქოქოსის ხრაშუნა" },
        price:   { en: "4.00 GEL", ka: "4.00 ლარი" },
      },
      {
        image: "Items/black-rum.png",
        name:    { en: "Black Rum", ka: "შავი რომი" },
        ingredients: { en: "Dark chocolate, rum ganache", ka: "შავი შოკოლადი, რომის განაში" },
        price:   { en: "4.20 GEL", ka: "4.20 ლარი" },
      },
      {
        image: "Items/teddy-bear.png",
        name:    { en: "Teddy Bear", ka: "დათუნია" },
        ingredients: { en: "Milk chocolate, marshmallow", ka: "რძიანი შოკოლადი, მარშმელოუ" },
        price:   { en: "4.80 GEL", ka: "4.80 ლარი" },
      },
      {
        image: "Items/amore.png",
        name:    { en: "Amore", ka: "ამორე" },
        ingredients: { en: "Milk chocolate, almond marzipan", ka: "რძიანი შოკოლადი, ნუშის მარციპანი" },
        price:   { en: "3.00 GEL", ka: "3.00 ლარი" },
      },
      {
        image: "Items/sapphire.png",
        name:    { en: "Sapphire", ka: "საფირონი" },
        ingredients: { en: "Milk chocolate, caramel crumble", ka: "რძიანი შოკოლადი, კარამელის ქრამბლი" },
        price:   { en: "4.50 GEL", ka: "4.50 ლარი" },
      },
      {
        image: "Items/pelamushi.png",
        name:    { en: "Pelamushi", ka: "ფელამუში" },
        ingredients: { en: "Dark chocolate, pelamushi jelly", ka: "შავი შოკოლადი, ფელამუშის ჟელე" },
        price:   { en: "3.00 GEL", ka: "3.00 ლარი" },
      },
      {
        image: "Items/ruby.png",
        name:    { en: "Ruby", ka: "რუბი" },
        ingredients: { en: "Milk chocolate, raspberry crunch, milk chocolate ganache", ka: "რძიანი შოკოლადი, ჟოლოს ხრაშუნა, რძიანი შოკოლადის განაში" },
        price:   { en: "4.50 GEL", ka: "4.50 ლარი" },
      },
      {
        image: "Items/hazelnut-truffle.png",
        name:    { en: "Hazelnut Truffle", ka: "თხილის ტრუფელი" },
        ingredients: { en: "", ka: "" },
        price:   { en: "4.50 GEL", ka: "4.50 ლარი" },
      },
      {
        image: "Items/classic-truffle.png",
        name:    { en: "Classic Truffle", ka: "კლასიკური ტრუფელი" },
        ingredients: { en: "", ka: "" },
        price:   { en: "4.00 GEL", ka: "4.00 ლარი" },
      },
      {
        image: "Items/chocolate-truffle.png",
        name:    { en: "Chocolate Truffle", ka: "შოკოლადის ტრუფელი" },
        ingredients: { en: "", ka: "" },
        price:   { en: "4.00 GEL", ka: "4.00 ლარი" },
      },
    ],
  },
  {
    name: { en: "Sweet Treats", ka: "ტკბილი ნუგბარი" },
    items: [
      {
        image: "Items/date-almond.png",
        name:    { en: "Date with Almond", ka: "ფინიკი ნუშით" },
        ingredients: { en: "Milk chocolate, date, almond", ka: "რძიანი შოკოლადი, ფინიკი, ნუში" },
        price:   { en: "5.50 GEL", ka: "5.50 ლარი" },
      },
      {
        image: "Items/date-hazelnut.png",
        name:    { en: "Date with Hazelnut", ka: "ფინიკი თხილით" },
        ingredients: { en: "Milk chocolate, date, Georgian hazelnut", ka: "რძიანი შოკოლადი, ფინიკი, ქართული თხილი" },
        price:   { en: "5.50 GEL", ka: "5.50 ლარი" },
      },
      {
        image: "Items/date-walnut.png",
        name:    { en: "Date with Walnut", ka: "ფინიკი ნიგვზით" },
        ingredients: { en: "Milk chocolate, date, walnut", ka: "შავი შოკოლადი, ფინიკი, ნიგვზი" },
        price:   { en: "5.50 GEL", ka: "5.50 ლარი" },
      },
      {
        image: "Items/raspberry-marmalade.png",
        name:    { en: "Raspberry Marmalade", ka: "ჟოლოს მარმელადი" },
        ingredients: { en: "", ka: "" },
        price:   { en: "3.00 GEL", ka: "3.00 ლარი" },
      },
      {
        image: "Items/mango-maracuja-marmalade.png",
        name:    { en: "Mango Maracuja Marmalade", ka: "მანგო მარაკუიას მარმელადი" },
        ingredients: { en: "", ka: "" },
        price:   { en: "3.00 GEL", ka: "3.00 ლარი" },
      },
      {
        image: "Items/orange-marmalade.png",
        name:    { en: "Orange Marmalade", ka: "ფორთოხლის მარმელადი" },
        ingredients: { en: "", ka: "" },
        price:   { en: "3.00 GEL", ka: "3.00 ლარი" },
      },
      {
        image: "Items/nougat.png",
        name:    { en: "Nougat", ka: "ნუგა" },
        ingredients: { en: "", ka: "" },
        price:   { en: "10 GEL", ka: "10 ლარი" },
      },
      {
        image: "Items/chocolate-nougat.png",
        name:    { en: "Chocolate Nougat", ka: "შოკოლადის ნუგა" },
        ingredients: { en: "", ka: "" },
        price:   { en: "11 GEL", ka: "11 ლარი" },
      },
      {
        image: "Items/marble.png",
        name:    { en: "Marble", ka: "მარმარილო" },
        ingredients: { en: "", ka: "" },
        price:   { en: "4.50 GEL", ka: "4.50 ლარი" },
      },
      {
        image: "Items/raspberry-dragee.png",
        name:    { en: "Raspberry Dragee", ka: "ჟოლოს დრაჟე" },
        ingredients: { en: "Milk chocolate, raspberry crunch", ka: "რძიანი შოკოლადი, ჟოლოს ხრაშუნა" },
        price:   { en: "4.00 GEL", ka: "4.00 ლარი" },
      },
    ],
  },
  {
    name: { en: "Dragees and Nuts", ka: "დრაჟეები და თხილეული" },
    items: [
      {
        image: "Items/hazelnut-dragee.png",
        name:    { en: "Hazelnut Dragee", ka: "თხილის დრაჟე" },
        ingredients: { en: "Milk chocolate, Georgian hazelnut", ka: "რძიანი შოკოლადი, ქართული თხილი" },
        price:   { en: "17.00 GEL", ka: "17.00 ლარი" },
      },
      {
        image: "Items/almond-dragee.png",
        name:    { en: "Almond Dragee", ka: "ნუშის დრაჟე" },
        ingredients: { en: "Milk chocolate, almond", ka: "რძიანი შოკოლადი, ნუში" },
        price:   { en: "17.00 GEL", ka: "17.00 ლარი" },
      },
      {
        image: "Items/caramelized-hazelnuts.png",
        name:    { en: "Caramelized Hazelnuts", ka: "კარამელიზირებული თხილი" },
        ingredients: { en: "", ka: "" },
        price:   { en: "100 grams 16 GEL", ka: "100 გრამი 16 ლარი" },
      },
      {
        image: "Items/caramelized-almonds.png",
        name:    { en: "Caramelized Almonds", ka: "კარამელიზირებული ნუში" },
        ingredients: { en: "", ka: "" },
        price:   { en: "100 grams 16 GEL", ka: "100 გრამი 16 ლარი" },
      },
      {
        image: "Items/caramelized-walnuts.png",
        name:    { en: "Caramelized Walnuts", ka: "კარამელიზირებული ნიგოზი" },
        ingredients: { en: "", ka: "" },
        price:   { en: "100 grams 16 GEL", ka: "100 გრამი 16 ლარი" },
      },
    ],
  },
  {
    name: { en: "Confectionery", ka: "საკონდიტრო ნაწარმი" },
    items: [
      {
        image: "Items/biscotti.png",
        name:    { en: "Biscotti", ka: "მისკოტი" },
        ingredients: { en: "", ka: "" },
        price:   { en: "4.00 GEL", ka: "4.00 ლარი" },
      },
      {
        image: "Items/chocolate-biscotti.png",
        name:    { en: "Chocolate Biscotti", ka: "შოკოლადის მისკოტი" },
        ingredients: { en: "", ka: "" },
        price:   { en: "4.00 GEL", ka: "4.00 ლარი" },
      },
    ],
  },
  {
    name: { en: "Chocolate Bars and Batons", ka: "შოკოლადის ფილეები და ბატონები" },
    items: [
      {
        image: "Items/dubai-chocolate.png",
        name:    { en: "Dubai Chocolate", ka: "დუბაის შოკოლადი" },
        ingredients: { en: "", ka: "" },
        price:   { en: "30.00 GEL", ka: "30.00 ლარი" },
      },
      {
        image: "Items/dark-milk-bar.png",
        name:    { en: "Dark or Milk Chocolate Bar", ka: "შავი ან რძიანი შოკოლადის ფილა" },
        ingredients: { en: "", ka: "" },
        price:   { en: "18.00 GEL", ka: "18.00 ლარი" },
      },
      {
        image: "Items/white-chocolate-bar.png",
        name:    { en: "White Chocolate Bar", ka: "თეთრი შოკოლადის ფილა" },
        ingredients: { en: "", ka: "" },
        price:   { en: "15.00 GEL", ka: "15.00 ლარი" },
      },
      {
        image: "Items/bar-hazelnuts-almonds.png",
        name:    { en: "Chocolate Bar with Hazelnuts or Almonds", ka: "შოკოლადის ფილა თხილით ან ნუშით" },
        ingredients: { en: "", ka: "" },
        price:   { en: "24.00 GEL", ka: "24.00 ლარი" },
      },
      {
        image: "Items/bar-freeze-dried-berries.png",
        name:    { en: "Chocolate Bar with Freeze-Dried Berries", ka: "შოკოლადის ფილა სუბლიმირებული კენკრით" },
        ingredients: { en: "", ka: "" },
        price:   { en: "20.00 GEL", ka: "20.00 ლარი" },
      },
      {
        image: "Items/galaxy.png",
        name:    { en: "Galaxy", ka: "გალაქტიკა" },
        ingredients: { en: "Milk chocolate, coffee ganache, praline crunch, hazelnut", ka: "რძიანი შოკოლადი, ყავის განაში, მრალინეს ხრაშუნა, თხილი" },
        price:   { en: "28.00 GEL", ka: "28.00 ლარი" },
      },
      {
        image: "Items/dates-dark-chocolate.png",
        name:    { en: "Dates with Dark Chocolate", ka: "ფინიკი შავი შოკოლადით" },
        ingredients: { en: "", ka: "" },
        price:   { en: "9.50 GEL", ka: "9.50 ლარი" },
      },
    ],
  },
  {
    name: { en: "Christmas Collection", ka: "საახალწლო კოლექცია" },
    items: [
      {
        image: "Items/christmas-tree.png",
        name:    { en: "Christmas Tree", ka: "შობის ხე" },
        ingredients: { en: "Milk chocolate, gianduja", ka: "რძიანი შოკოლადი, ჯანჯუა" },
        price:   { en: "4.00 GEL", ka: "4.00 ლარი" },
      },
      {
        image: "Items/christmas-bonbon.png",
        name:    { en: "Christmas Bonbon", ka: "შობის ბონბონი" },
        ingredients: { en: "Milk chocolate, caramel crumble", ka: "რძიანი შოკოლადი, კარამელის ქრამბლი" },
        price:   { en: "4.00 GEL", ka: "4.00 ლარი" },
      },
      {
        image: "Items/santa-claus.png",
        name:    { en: "Santa Claus", ka: "სანტა კლაუსი" },
        ingredients: { en: "Milk chocolate, marshmallow, speculoos crunch coated in milk chocolate", ka: "რძიანი შოკოლადი, მარშმელოუ, სპეკულოს ხრაშუნა რძიანი შოკოლადით" },
        price:   { en: "32.00 GEL", ka: "32.00 ლარი" },
      },
      {
        image: "Items/chocolate-box.png",
        name:    { en: "Chocolate Box", ka: "შოკოლადის ყუთი" },
        ingredients: { en: "White chocolate", ka: "თეთრი შოკოლადი" },
        price:   { en: "18.00 GEL", ka: "18.00 ლარი" },
      },
      {
        image: "Items/scarlett.png",
        name:    { en: "Scarlett", ka: "სკარლეთი" },
        ingredients: { en: "White chocolate", ka: "თეთრი შოკოლადი" },
        price:   { en: "7.00 GEL", ka: "7.00 ლარი" },
      },
      {
        image: "Items/new-year-bar.png",
        name:    { en: "New Year Chocolate Bar", ka: "ახალი წლის შოკოლადის ფილა" },
        ingredients: { en: "Milk chocolate", ka: "რძიანი შოკოლადი" },
        price:   { en: "24.00 GEL", ka: "24.00 ლარი" },
      },
    ],
  },
];