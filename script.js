
const books = [{"name": "Harry Potter and the Philosopher's Stone", "page": "harry.html", "old": "₹499", "price": "₹399", "genre": "Magic", "desc": "A popular magic book available at Bookworm."}, {"name": "Harry Potter and the Chamber of Secrets", "page": "output.html", "old": "₹599", "price": "₹449", "genre": "Magic", "desc": "A popular magic book available at Bookworm."}, {"name": "Harry Potter and the Prisoner of Azkaban", "page": "output.html", "old": "₹699", "price": "₹499", "genre": "Magic", "desc": "A popular magic book available at Bookworm."}, {"name": "Harry Potter and the Goblet of Fire", "page": "output.html", "old": "₹799", "price": "₹549", "genre": "Magic", "desc": "A popular magic book available at Bookworm."}, {"name": "Harry Potter and the Order of the Phoenix", "page": "output.html", "old": "₹899", "price": "₹799", "genre": "Magic", "desc": "A popular magic book available at Bookworm."}, {"name": "Harry Potter and the Half-Blood Prince", "page": "output.html", "old": "₹999", "price": "₹849", "genre": "Magic", "desc": "A popular magic book available at Bookworm."}, {"name": "Harry Potter and the Deathly Hallows", "page": "output.html", "old": "₹499", "price": "₹299", "genre": "Magic", "desc": "A popular magic book available at Bookworm."}, {"name": "Harry Potter and the Cursed Child", "page": "output.html", "old": "₹599", "price": "₹349", "genre": "Magic", "desc": "A popular magic book available at Bookworm."}, {"name": "Fantastic Beasts and Where to Find Them", "page": "output.html", "old": "₹699", "price": "₹599", "genre": "Magic", "desc": "A popular magic book available at Bookworm."}, {"name": "Quidditch Through the Ages", "page": "output.html", "old": "₹799", "price": "₹649", "genre": "Magic", "desc": "A popular magic book available at Bookworm."}, {"name": "The Tales of Beedle the Bard", "page": "output.html", "old": "₹899", "price": "₹699", "genre": "Magic", "desc": "A popular magic book available at Bookworm."}, {"name": "Wings of Fire: The Dragonet Prophecy", "page": "output.html", "old": "₹999", "price": "₹749", "genre": "Magic", "desc": "A popular magic book available at Bookworm."}, {"name": "Wings of Fire: The Lost Heir", "page": "output.html", "old": "₹499", "price": "₹399", "genre": "Magic", "desc": "A popular magic book available at Bookworm."}, {"name": "Wings of Fire: The Hidden Kingdom", "page": "output.html", "old": "₹599", "price": "₹449", "genre": "Magic", "desc": "A popular magic book available at Bookworm."}, {"name": "Wings of Fire: The Dark Secret", "page": "output.html", "old": "₹699", "price": "₹499", "genre": "Magic", "desc": "A popular magic book available at Bookworm."}, {"name": "Wings of Fire: The Brightest Night", "page": "output.html", "old": "₹799", "price": "₹549", "genre": "Magic", "desc": "A popular magic book available at Bookworm."}, {"name": "Wings of Fire: Moon Rising", "page": "output.html", "old": "₹899", "price": "₹799", "genre": "Magic", "desc": "A popular magic book available at Bookworm."}, {"name": "Wings of Fire: Winter Turning", "page": "output.html", "old": "₹999", "price": "₹849", "genre": "Magic", "desc": "A popular magic book available at Bookworm."}, {"name": "Wings of Fire: Escaping Peril", "page": "output.html", "old": "₹499", "price": "₹299", "genre": "Magic", "desc": "A popular magic book available at Bookworm."}, {"name": "Wings of Fire: Talons of Power", "page": "output.html", "old": "₹599", "price": "₹349", "genre": "Magic", "desc": "A popular magic book available at Bookworm."}, {"name": "Wings of Fire: Darkness of Dragons", "page": "output.html", "old": "₹699", "price": "₹599", "genre": "Magic", "desc": "A popular magic book available at Bookworm."}, {"name": "Wings of Fire: The Lost Continent", "page": "output.html", "old": "₹799", "price": "₹649", "genre": "Magic", "desc": "A popular magic book available at Bookworm."}, {"name": "Wings of Fire: The Hive Queen", "page": "output.html", "old": "₹899", "price": "₹699", "genre": "Magic", "desc": "A popular magic book available at Bookworm."}, {"name": "Wings of Fire: The Poison Jungle", "page": "output.html", "old": "₹999", "price": "₹749", "genre": "Magic", "desc": "A popular magic book available at Bookworm."}, {"name": "Wings of Fire: The Dangerous Gift", "page": "output.html", "old": "₹499", "price": "₹399", "genre": "Magic", "desc": "A popular magic book available at Bookworm."}, {"name": "Wings of Fire: The Flames of Hope", "page": "output.html", "old": "₹599", "price": "₹449", "genre": "Magic", "desc": "A popular magic book available at Bookworm."}, {"name": "Wings of Fire: Darkstalker", "page": "output.html", "old": "₹699", "price": "₹499", "genre": "Magic", "desc": "A popular magic book available at Bookworm."}, {"name": "Wings of Fire: Dragonslayer", "page": "output.html", "old": "₹799", "price": "₹549", "genre": "Magic", "desc": "A popular magic book available at Bookworm."}, {"name": "Wings of Fire: The Winglets Quartet", "page": "output.html", "old": "₹899", "price": "₹799", "genre": "Magic", "desc": "A popular magic book available at Bookworm."}, {"name": "Wings of Fire: Prisoners", "page": "output.html", "old": "₹999", "price": "₹849", "genre": "Magic", "desc": "A popular magic book available at Bookworm."}, {"name": "Wings of Fire: Assassin", "page": "output.html", "old": "₹499", "price": "₹299", "genre": "Magic", "desc": "A popular magic book available at Bookworm."}, {"name": "Wings of Fire: Deserter", "page": "output.html", "old": "₹599", "price": "₹349", "genre": "Magic", "desc": "A popular magic book available at Bookworm."}, {"name": "Wings of Fire: Runaway", "page": "output.html", "old": "₹699", "price": "₹599", "genre": "Magic", "desc": "A popular magic book available at Bookworm."}, {"name": "Diary of a Wimpy Kid", "page": "output.html", "old": "₹799", "price": "₹649", "genre": "Fiction", "desc": "A popular fiction book available at Bookworm."}, {"name": "Diary of a Wimpy Kid: Rodrick Rules", "page": "output.html", "old": "₹899", "price": "₹699", "genre": "Fiction", "desc": "A popular fiction book available at Bookworm."}, {"name": "Diary of a Wimpy Kid: The Last Straw", "page": "output.html", "old": "₹999", "price": "₹749", "genre": "Fiction", "desc": "A popular fiction book available at Bookworm."}, {"name": "Diary of a Wimpy Kid: Dog Days", "page": "output.html", "old": "₹499", "price": "₹399", "genre": "Fiction", "desc": "A popular fiction book available at Bookworm."}, {"name": "Diary of a Wimpy Kid: The Ugly Truth", "page": "output.html", "old": "₹599", "price": "₹449", "genre": "Fiction", "desc": "A popular fiction book available at Bookworm."}, {"name": "Diary of a Wimpy Kid: Cabin Fever", "page": "output.html", "old": "₹699", "price": "₹499", "genre": "Fiction", "desc": "A popular fiction book available at Bookworm."}, {"name": "Diary of a Wimpy Kid: The Third Wheel", "page": "output.html", "old": "₹799", "price": "₹549", "genre": "Fiction", "desc": "A popular fiction book available at Bookworm."}, {"name": "Diary of a Wimpy Kid: Hard Luck", "page": "output.html", "old": "₹899", "price": "₹799", "genre": "Fiction", "desc": "A popular fiction book available at Bookworm."}, {"name": "Diary of a Wimpy Kid: The Long Haul", "page": "output.html", "old": "₹999", "price": "₹849", "genre": "Fiction", "desc": "A popular fiction book available at Bookworm."}, {"name": "Diary of a Wimpy Kid: Old School", "page": "output.html", "old": "₹499", "price": "₹299", "genre": "Fiction", "desc": "A popular fiction book available at Bookworm."}, {"name": "Diary of a Wimpy Kid: Double Down", "page": "output.html", "old": "₹599", "price": "₹349", "genre": "Fiction", "desc": "A popular fiction book available at Bookworm."}, {"name": "Diary of a Wimpy Kid: The Getaway", "page": "output.html", "old": "₹699", "price": "₹599", "genre": "Fiction", "desc": "A popular fiction book available at Bookworm."}, {"name": "Diary of a Wimpy Kid: The Meltdown", "page": "output.html", "old": "₹799", "price": "₹649", "genre": "Fiction", "desc": "A popular fiction book available at Bookworm."}, {"name": "Diary of a Wimpy Kid: Wrecking Ball", "page": "output.html", "old": "₹899", "price": "₹699", "genre": "Fiction", "desc": "A popular fiction book available at Bookworm."}, {"name": "Diary of a Wimpy Kid: The Deep End", "page": "output.html", "old": "₹999", "price": "₹749", "genre": "Fiction", "desc": "A popular fiction book available at Bookworm."}, {"name": "Diary of a Wimpy Kid: Big Shot", "page": "output.html", "old": "₹499", "price": "₹399", "genre": "Fiction", "desc": "A popular fiction book available at Bookworm."}, {"name": "Diary of a Wimpy Kid: Diper Överlöde", "page": "output.html", "old": "₹599", "price": "₹449", "genre": "Fiction", "desc": "A popular fiction book available at Bookworm."}, {"name": "Diary of a Wimpy Kid: No Brainer", "page": "output.html", "old": "₹699", "price": "₹499", "genre": "Fiction", "desc": "A popular fiction book available at Bookworm."}, {"name": "Diary of a Wimpy Kid: Hot Mess", "page": "output.html", "old": "₹799", "price": "₹549", "genre": "Fiction", "desc": "A popular fiction book available at Bookworm."}, {"name": "The Lightning Thief", "page": "percy.html", "old": "₹899", "price": "₹799", "genre": "Adventure", "desc": "A popular adventure book available at Bookworm."}, {"name": "The Sea of Monsters", "page": "output.html", "old": "₹999", "price": "₹849", "genre": "Adventure", "desc": "A popular adventure book available at Bookworm."}, {"name": "The Titan's Curse", "page": "output.html", "old": "₹499", "price": "₹299", "genre": "Adventure", "desc": "A popular adventure book available at Bookworm."}, {"name": "The Battle of the Labyrinth", "page": "output.html", "old": "₹599", "price": "₹349", "genre": "Adventure", "desc": "A popular adventure book available at Bookworm."}, {"name": "The Last Olympian", "page": "output.html", "old": "₹699", "price": "₹599", "genre": "Adventure", "desc": "A popular adventure book available at Bookworm."}, {"name": "The Lost Hero", "page": "output.html", "old": "₹799", "price": "₹649", "genre": "Adventure", "desc": "A popular adventure book available at Bookworm."}, {"name": "The Son of Neptune", "page": "output.html", "old": "₹899", "price": "₹699", "genre": "Adventure", "desc": "A popular adventure book available at Bookworm."}, {"name": "The Mark of Athena", "page": "output.html", "old": "₹999", "price": "₹749", "genre": "Adventure", "desc": "A popular adventure book available at Bookworm."}, {"name": "The House of Hades", "page": "output.html", "old": "₹499", "price": "₹399", "genre": "Adventure", "desc": "A popular adventure book available at Bookworm."}, {"name": "The Blood of Olympus", "page": "output.html", "old": "₹599", "price": "₹449", "genre": "Adventure", "desc": "A popular adventure book available at Bookworm."}, {"name": "The Hidden Oracle", "page": "output.html", "old": "₹699", "price": "₹499", "genre": "Fiction", "desc": "A popular fiction book available at Bookworm."}, {"name": "The Dark Prophecy", "page": "output.html", "old": "₹799", "price": "₹549", "genre": "Fiction", "desc": "A popular fiction book available at Bookworm."}, {"name": "The Burning Maze", "page": "output.html", "old": "₹899", "price": "₹799", "genre": "Fiction", "desc": "A popular fiction book available at Bookworm."}, {"name": "The Tyrant's Tomb", "page": "output.html", "old": "₹999", "price": "₹849", "genre": "Fiction", "desc": "A popular fiction book available at Bookworm."}, {"name": "The Tower of Nero", "page": "output.html", "old": "₹499", "price": "₹299", "genre": "Adventure", "desc": "A popular adventure book available at Bookworm."}, {"name": "The Chalice of the Gods", "page": "output.html", "old": "₹599", "price": "₹349", "genre": "Adventure", "desc": "A popular adventure book available at Bookworm."}, {"name": "Wrath of the Triple Goddess", "page": "output.html", "old": "₹699", "price": "₹599", "genre": "Fiction", "desc": "A popular fiction book available at Bookworm."}, {"name": "The Sun and the Star", "page": "output.html", "old": "₹799", "price": "₹649", "genre": "Fiction", "desc": "A popular fiction book available at Bookworm."}, {"name": "The Sword of Summer", "page": "output.html", "old": "₹899", "price": "₹699", "genre": "Adventure", "desc": "A popular adventure book available at Bookworm."}, {"name": "The Hammer of Thor", "page": "output.html", "old": "₹999", "price": "₹749", "genre": "Adventure", "desc": "A popular adventure book available at Bookworm."}, {"name": "The Ship of the Dead", "page": "output.html", "old": "₹499", "price": "₹399", "genre": "Adventure", "desc": "A popular adventure book available at Bookworm."}, {"name": "The Red Pyramid", "page": "output.html", "old": "₹599", "price": "₹449", "genre": "Adventure", "desc": "A popular adventure book available at Bookworm."}, {"name": "The Throne of Fire", "page": "output.html", "old": "₹699", "price": "₹499", "genre": "Adventure", "desc": "A popular adventure book available at Bookworm."}, {"name": "The Serpent's Shadow", "page": "output.html", "old": "₹799", "price": "₹549", "genre": "Adventure", "desc": "A popular adventure book available at Bookworm."}, {"name": "Atomic Habits", "page": "atomic.html", "old": "₹899", "price": "₹799", "genre": "Non-Fiction", "desc": "A popular non-fiction book available at Bookworm."}, {"name": "The Hunger Games", "page": "hunger.html", "old": "₹999", "price": "₹849", "genre": "Adventure", "desc": "A popular adventure book available at Bookworm."}, {"name": "Catching Fire", "page": "output.html", "old": "₹499", "price": "₹299", "genre": "Fiction", "desc": "A popular fiction book available at Bookworm."}, {"name": "Mockingjay", "page": "output.html", "old": "₹599", "price": "₹349", "genre": "Fiction", "desc": "A popular fiction book available at Bookworm."}, {"name": "The Ballad of Songbirds and Snakes", "page": "output.html", "old": "₹699", "price": "₹599", "genre": "Fiction", "desc": "A popular fiction book available at Bookworm."}, {"name": "Wonder", "page": "output.html", "old": "₹799", "price": "₹649", "genre": "Fiction", "desc": "A popular fiction book available at Bookworm."}, {"name": "Dog Man", "page": "output.html", "old": "₹899", "price": "₹699", "genre": "Fiction", "desc": "A popular fiction book available at Bookworm."}, {"name": "The Hobbit", "page": "output.html", "old": "₹999", "price": "₹749", "genre": "Fiction", "desc": "A popular fiction book available at Bookworm."}, {"name": "The Lord of the Rings", "page": "output.html", "old": "₹499", "price": "₹399", "genre": "Fiction", "desc": "A popular fiction book available at Bookworm."}, {"name": "Charlie and the Chocolate Factory", "page": "output.html", "old": "₹599", "price": "₹449", "genre": "Fiction", "desc": "A popular fiction book available at Bookworm."}, {"name": "Matilda", "page": "output.html", "old": "₹699", "price": "₹499", "genre": "Fiction", "desc": "A popular fiction book available at Bookworm."}, {"name": "The BFG", "page": "output.html", "old": "₹799", "price": "₹549", "genre": "Fiction", "desc": "A popular fiction book available at Bookworm."}, {"name": "The Witches", "page": "output.html", "old": "₹899", "price": "₹799", "genre": "Fiction", "desc": "A popular fiction book available at Bookworm."}, {"name": "James and the Giant Peach", "page": "output.html", "old": "₹999", "price": "₹849", "genre": "Fiction", "desc": "A popular fiction book available at Bookworm."}, {"name": "The Famous Five: Five on a Treasure Island", "page": "output.html", "old": "₹499", "price": "₹299", "genre": "Fiction", "desc": "A popular fiction book available at Bookworm."}, {"name": "The Secret Seven", "page": "output.html", "old": "₹599", "price": "₹349", "genre": "Fiction", "desc": "A popular fiction book available at Bookworm."}, {"name": "The Secret Garden", "page": "output.html", "old": "₹699", "price": "₹599", "genre": "Fiction", "desc": "A popular fiction book available at Bookworm."}, {"name": "A Wrinkle in Time", "page": "output.html", "old": "₹799", "price": "₹649", "genre": "Fiction", "desc": "A popular fiction book available at Bookworm."}, {"name": "The Lion, the Witch and the Wardrobe", "page": "output.html", "old": "₹899", "price": "₹699", "genre": "Fiction", "desc": "A popular fiction book available at Bookworm."}, {"name": "Prince Caspian", "page": "output.html", "old": "₹999", "price": "₹749", "genre": "Fiction", "desc": "A popular fiction book available at Bookworm."}, {"name": "The Voyage of the Dawn Treader", "page": "output.html", "old": "₹499", "price": "₹399", "genre": "Fiction", "desc": "A popular fiction book available at Bookworm."}, {"name": "The Silver Chair", "page": "output.html", "old": "₹599", "price": "₹449", "genre": "Fiction", "desc": "A popular fiction book available at Bookworm."}, {"name": "The Horse and His Boy", "page": "output.html", "old": "₹699", "price": "₹499", "genre": "Fiction", "desc": "A popular fiction book available at Bookworm."}, {"name": "The Magician's Nephew", "page": "output.html", "old": "₹799", "price": "₹549", "genre": "Fiction", "desc": "A popular fiction book available at Bookworm."}, {"name": "The Last Battle", "page": "output.html", "old": "₹899", "price": "₹799", "genre": "Fiction", "desc": "A popular fiction book available at Bookworm."}, {"name": "Eragon", "page": "output.html", "old": "₹999", "price": "₹849", "genre": "Adventure", "desc": "A popular adventure book available at Bookworm."}, {"name": "Eldest", "page": "output.html", "old": "₹499", "price": "₹299", "genre": "Fiction", "desc": "A popular fiction book available at Bookworm."}, {"name": "Brisingr", "page": "output.html", "old": "₹599", "price": "₹349", "genre": "Fiction", "desc": "A popular fiction book available at Bookworm."}, {"name": "Inheritance", "page": "output.html", "old": "₹699", "price": "₹599", "genre": "Fiction", "desc": "A popular fiction book available at Bookworm."}, {"name": "Murtagh", "page": "output.html", "old": "₹799", "price": "₹649", "genre": "Fiction", "desc": "A popular fiction book available at Bookworm."}, {"name": "Alex Rider: Stormbreaker", "page": "output.html", "old": "₹899", "price": "₹699", "genre": "Adventure", "desc": "A popular adventure book available at Bookworm."}, {"name": "Alex Rider: Point Blanc", "page": "output.html", "old": "₹999", "price": "₹749", "genre": "Adventure", "desc": "A popular adventure book available at Bookworm."}, {"name": "Alex Rider: Skeleton Key", "page": "output.html", "old": "₹499", "price": "₹399", "genre": "Adventure", "desc": "A popular adventure book available at Bookworm."}, {"name": "Alex Rider: Eagle Strike", "page": "output.html", "old": "₹599", "price": "₹449", "genre": "Adventure", "desc": "A popular adventure book available at Bookworm."}, {"name": "Artemis Fowl", "page": "output.html", "old": "₹699", "price": "₹499", "genre": "Magic", "desc": "A popular magic book available at Bookworm."}, {"name": "The Maze Runner", "page": "output.html", "old": "₹799", "price": "₹549", "genre": "Adventure", "desc": "A popular adventure book available at Bookworm."}, {"name": "The Scorch Trials", "page": "output.html", "old": "₹899", "price": "₹799", "genre": "Fiction", "desc": "A popular fiction book available at Bookworm."}, {"name": "The Death Cure", "page": "output.html", "old": "₹999", "price": "₹849", "genre": "Fiction", "desc": "A popular fiction book available at Bookworm."}, {"name": "Divergent", "page": "output.html", "old": "₹499", "price": "₹299", "genre": "Adventure", "desc": "A popular adventure book available at Bookworm."}, {"name": "Insurgent", "page": "output.html", "old": "₹599", "price": "₹349", "genre": "Fiction", "desc": "A popular fiction book available at Bookworm."}, {"name": "Allegiant", "page": "output.html", "old": "₹699", "price": "₹599", "genre": "Fiction", "desc": "A popular fiction book available at Bookworm."}, {"name": "The Fault in Our Stars", "page": "output.html", "old": "₹799", "price": "₹649", "genre": "Fiction", "desc": "A popular fiction book available at Bookworm."}, {"name": "The Giver", "page": "output.html", "old": "₹899", "price": "₹699", "genre": "Fiction", "desc": "A popular fiction book available at Bookworm."}, {"name": "Holes", "page": "output.html", "old": "₹999", "price": "₹749", "genre": "Fiction", "desc": "A popular fiction book available at Bookworm."}, {"name": "The Book Thief", "page": "output.html", "old": "₹499", "price": "₹399", "genre": "Fiction", "desc": "A popular fiction book available at Bookworm."}, {"name": "The Alchemist", "page": "output.html", "old": "₹599", "price": "₹449", "genre": "Fiction", "desc": "A popular fiction book available at Bookworm."}, {"name": "Ikigai", "page": "output.html", "old": "₹699", "price": "₹499", "genre": "Non-Fiction", "desc": "A popular non-fiction book available at Bookworm."}, {"name": "Rich Dad Poor Dad", "page": "output.html", "old": "₹799", "price": "₹549", "genre": "Non-Fiction", "desc": "A popular non-fiction book available at Bookworm."}, {"name": "The Psychology of Money", "page": "output.html", "old": "₹899", "price": "₹799", "genre": "Non-Fiction", "desc": "A popular non-fiction book available at Bookworm."}, {"name": "Deep Work", "page": "output.html", "old": "₹999", "price": "₹849", "genre": "Non-Fiction", "desc": "A popular non-fiction book available at Bookworm."}, {"name": "The 7 Habits of Highly Effective People", "page": "output.html", "old": "₹499", "price": "₹299", "genre": "Non-Fiction", "desc": "A popular non-fiction book available at Bookworm."}, {"name": "Bookworm Special Combo", "page": "output.html", "old": "₹3296", "price": "₹1999", "genre": "Best Seller", "desc": "Includes Atomic Habits, Hunger Games, Harry Potter, and Percy Jackson."}];
const ownerEmail = "raghavmalodia12@gmail.com";

function moonIcon(){
  return `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M21 14.5A8.5 8.5 0 0 1 9.5 3 7 7 0 1 0 21 14.5z"/></svg>`;
}

function sunIcon(){
  return `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>`;
}

function setupTheme(){
  const btn = document.getElementById("modeBtn");
  if(!btn) return;

  if(localStorage.getItem("theme") === "dark"){
    document.body.classList.add("dark");
  }

  btn.innerHTML = document.body.classList.contains("dark") ? sunIcon() : moonIcon();

  btn.addEventListener("click", function(){
    document.body.classList.toggle("dark");
    localStorage.setItem("theme", document.body.classList.contains("dark") ? "dark" : "light");
    btn.innerHTML = document.body.classList.contains("dark") ? sunIcon() : moonIcon();
  });
}

function showBookwormAlert(bookName){
  const oldAlert = document.querySelector(".bookworm-alert");
  if(oldAlert) oldAlert.remove();

  const alertBox = document.createElement("div");
  alertBox.className = "bookworm-alert";
  alertBox.innerHTML = `
    <h3>Added to Cart</h3>
    <p>${bookName} has been put in your cart.</p>
  `;
  document.body.appendChild(alertBox);

  setTimeout(function(){
    alertBox.remove();
  }, 2800);
}

function addToCart(name, price){
  let cart = JSON.parse(localStorage.getItem("bookwormCart") || "[]");
  cart.push({name:name, price:price});
  localStorage.setItem("bookwormCart", JSON.stringify(cart));
  showBookwormAlert(name);
  renderCart();
}

function removeCart(index){
  let cart = JSON.parse(localStorage.getItem("bookwormCart") || "[]");
  cart.splice(index, 1);
  localStorage.setItem("bookwormCart", JSON.stringify(cart));
  renderCart();
}

function renderCart(){
  const box = document.getElementById("cartItems");
  if(!box) return;

  let cart = JSON.parse(localStorage.getItem("bookwormCart") || "[]");

  if(cart.length === 0){
    box.innerHTML = `<p>Your cart is empty. Add books first.</p><a class="btn" href="books.html">Go to Books</a>`;
    return;
  }

  let total = 0;
  let rows = cart.map(function(item, index){
    total += Number(item.price.replace("₹", ""));
    return `
      <div class="cart-row">
        <b>${item.name}</b>
        <span>${item.price}</span>
        <button class="btn outline" onclick="removeCart(${index})">Remove</button>
      </div>
    `;
  }).join("");

  box.innerHTML = rows + `
    <h2>Total: ₹${total}</h2>
    <button class="btn" onclick="checkout()">Checkout</button>
  `;
}

function checkout(){
  let cart = JSON.parse(localStorage.getItem("bookwormCart") || "[]");

  if(cart.length === 0){
    showBookwormAlert("No book");
    return;
  }

  let total = 0;
  let bookList = cart.map(function(item, index){
    total += Number(item.price.replace("₹", ""));
    return `${index + 1}. ${item.name} - ${item.price}`;
  }).join("\n");

  let subject = "Bookworm Book Purchase Request";
  let body =
`Hello Raghav,

I want to buy these books:

${bookList}

Total: ₹${total}

Please tell me how I can buy these books.

Thank you.`;

  window.location.href =
    "mailto:" + ownerEmail +
    "?subject=" + encodeURIComponent(subject) +
    "&body=" + encodeURIComponent(body);
}

function setupSearch(){
  const input = document.getElementById("searchInput");
  const suggestions = document.getElementById("suggestions");
  if(!input) return;

  if(suggestions){
    suggestions.innerHTML = books.slice(0, 12).map(function(book){
      return `<span class="chip" onclick="quickSearch('${book.name.replace(/'/g, "\\'")}')">${book.name}</span>`;
    }).join("");
  }

  input.addEventListener("input", function(){
    showResults(input.value);
  });

  showResults("");
}

function quickSearch(text){
  const input = document.getElementById("searchInput");
  if(input){
    input.value = text;
    showResults(text);
  }
}

function showResults(query){
  const results = document.getElementById("searchResults");
  if(!results) return;

  const search = query.trim().toLowerCase();

  let found = books.filter(function(book){
    return book.name.toLowerCase().includes(search) ||
           book.genre.toLowerCase().includes(search) ||
           book.desc.toLowerCase().includes(search);
  });

  if(search === ""){
    found = books;
  }

  if(found.length === 0){
    results.innerHTML = `<div class="card"><h3>No books found</h3><p>Try Harry Potter, Percy Jackson, Wings of Fire, Diary of a Wimpy Kid, or Atomic Habits.</p></div>`;
    return;
  }

  results.innerHTML = found.map(function(book){
    return `
      <div class="card book-card">
        <div class="cover">${book.name}</div>
        <h3>${book.name}</h3>
        <p>${book.desc}</p>
        <p><b>${book.genre}</b></p>
        <p class="price"><del>${book.old}</del><strong>${book.price}</strong></p>
        <a class="btn outline" href="${book.page}">Details</a>
        <button class="btn" onclick="addToCart('${book.name.replace(/'/g, "\\'")}','${book.price}')">Add to Cart</button>
      </div>
    `;
  }).join("");
}

document.addEventListener("DOMContentLoaded", function(){
  setupTheme();
  setupSearch();
  renderCart();
});
