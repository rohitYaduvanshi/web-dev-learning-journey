/*
================================================================================
DOM MASTER GUIDE - HAR LINE KYUN LIKHI HAI + FUTURE MEIN KAISE USE KAREIN
================================================================================

Sabse pehle ek core baat samajh:
- HTML sirf ek static file hai (jaise ek building ka blueprint).
- Jab browser HTML ko load karta hai, woh har tag (<h1>, <p>, <button>) ka
  ek JavaScript OBJECT banata hai aur unhe ek tree (DOM) mein jod deta hai.
- `document` woh MAIN OBJECT hai jiske paas poore webpage ka control hota hai.

HAR SECTION MEIN 3 CHEEZEIN LIKHI HAIN:
  1) YE LINE KYUN HAI?   -> Agar ye na likhein to kya gadbad hogi.
  2) KAISE KAAM KARTA?   -> Browser aur JS ke beech kya hota hai.
  3) FUTURE USE CASE     -> Real apps (React/Vanilla/Projects) mein kahan lagega.
================================================================================
*/


// =============================================================================
// STEP 0: DOMContentLoaded — "Pehle poora HTML taiyar hone do"
// =============================================================================
// YE LINE KYUN HAI?
//   Kabhi-kabhi JS fast load ho jaati hai aur HTML tags abhi browser bana hi raha
//   hota hai. Agar HTML banne se pehle getElementById chal gaya to `null` milega
//   aur code crash ho jayega ("Cannot read properties of null").
//   `DOMContentLoaded` guarantee deta hai ki poora HTML parse ho chuka hai.
// FUTURE USE CASE:
//   Page khulte hi initial data load karna (jaise localStorage se saved todos
//   nikal ke screen pe dikhana, ya API call karke dashboard populate karna).
document.addEventListener("DOMContentLoaded", function () {
  console.log("DOM poori tarah load ho chuka hai! Ab JS safe hai.");
  updateWindowSize();
});


// =============================================================================
// STEP 1: ELEMENT SELECT KARNA & TEXT / HTML BADALNA
// =============================================================================
// YE LINES KYUN HAIN?
//   JS ko bina bataye kaise pata chalega ki screen ke kaunse <p> ya <button> ko
//   pakadna hai? Isliye pehle `document.getElementById(...)` se us element ka
//   reference (address) ek variable mein store karte hain.
const statusText = document.getElementById("statusText");
const changeTextBtn = document.getElementById("changeTextBtn");
const changeHtmlBtn = document.getElementById("changeHtmlBtn");

// YE `.addEventListener("click", ...)` KYUN HAI?
//   Browser ko bol rahe hain: "Is button pe nazar rakho. Jaise hi user click
//   kare, ye callback function chalana." Bina iske code sirf page load pe ek
//   baar chal ke khatam ho jayega, click pe kuch nahi hoga!
changeTextBtn.addEventListener("click", function () {
  // `.textContent` sirf plain text dalta hai. Agar isme "<b>Hi</b>" likhoge
  // to screen pe literally <b>Hi</b> likha dikhega (HTML render nahi hoga).
  // FUTURE USE CASE: User ka naam, chat message, comment dikhana (XSS attack
  // se bachne ke liye user input hamesha textContent se dikhate hain!).
  statusText.textContent = "Text badal gaya! (textContent safe hai user input ke liye)";
});

changeHtmlBtn.addEventListener("click", function () {
  // `.innerHTML` tags ko real HTML bana ke render karta hai.
  // FUTURE USE CASE: Jab khud ke trusted HTML cards ya formatted badge dikhane ho
  // (e.g., Weather icon + temperature bold mein dikhana).
  statusText.innerHTML = "Ab <strong>Bold HTML</strong> render hua hai <em>innerHTML</em> se!";
});


// =============================================================================
// STEP 2: INPUT SE VALUE LENA (.value) + TYPE CONVERSION
// =============================================================================
const num1Input = document.getElementById("num1");
const num2Input = document.getElementById("num2");
const addBtn = document.getElementById("addBtn");
const addResult = document.getElementById("addResult");

addBtn.addEventListener("click", function () {
  // YE `.value` KYUN HAI?
  //   Normal <p> ya <h1> mein text `.textContent` mein hota hai, lekin <input>
  //   tag ke andar user jo type karta hai woh `.value` property mein hota hai!
  // YE `Number(...)` KYUN HAI?
  //   HTML input se aane wali HAR value hamesha STRING hoti hai ("10", "20")!
  //   Agar Number() na lagao to "10" + "20" = "1020" ban jayega, 30 nahi!
  const raw1 = num1Input.value.trim();
  const raw2 = num2Input.value.trim();

  // YE `if` CHECK KYUN HAI?
  //   Agar user khali input pe button daba de to `Number("")` 0 ban jata hai ya
  //   NaN aa sakta hai. Real apps mein pehle input validate karte hain.
  if (raw1 === "" || raw2 === "") {
    addResult.textContent = "Pehle dono numbers enter karo!";
    addResult.style.color = "#f87171";
    return; // Yahan function rok diya, aage ka code nahi chalega
  }

  const sum = Number(raw1) + Number(raw2);
  addResult.textContent = `Addition = ${sum}`;
  addResult.style.color = "#4ade80";

  // FUTURE USE CASE:
  //   Calculator, EMI/Tax estimator, Expense tracker mein amount add karna,
  //   ya Search bar mein user kya type kar raha hai wo read karna.
});


// =============================================================================
// STEP 3: STYLES & CSS CLASSES MANIPULATE KARNA (classList)
// =============================================================================
const themePara = document.getElementById("themePara");
const toggleClassBtn = document.getElementById("toggleClassBtn");

toggleClassBtn.addEventListener("click", function () {
  // YE `classList.toggle(...)` KYUN USE KARTE HAIN `el.style` KI JAGAH?
  //   `el.style.color = "red"` ek-ek CSS property likhne mein ganda aur lamba
  //   hota hai. Iske bajaye CSS file mein ek `.highlight` class bana lo aur JS se
  //   sirf class on/off karo!
  //   `toggle()` check karta hai: class lagi hai to hata dega, nahi lagi to laga dega.
  themePara.classList.toggle("highlight");

  // FUTURE USE CASE:
  //   Dark Mode / Light Mode switch, Mobile hamburger menu open/close,
  //   Accordion FAQ kholna/band karna, Active tab highlight karna.
});


// =============================================================================
// STEP 4: NAYA ELEMENT BANANA (createElement), JODNA (appendChild), HATANA (remove)
// =============================================================================
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const removeLastBtn = document.getElementById("removeLastBtn");
const taskList = document.getElementById("taskList");

addTaskBtn.addEventListener("click", function () {
  const taskText = taskInput.value.trim();
  if (taskText === "") {
    alert("Kuch task to likho pehle!");
    return;
  }

  // LINE 1: `document.createElement("li")`
  //   YE LINE KYUN HAI? Memory (RAM) mein ek naya <li> tag banati hai. Abhi ye
  //   screen pe nahi dikhega jab tak ise kisi parent (ul) ke andar na dalein.
  const newLi = document.createElement("li");

  // LINE 2: `newLi.textContent = taskText`
  //   Us naye <li> ke andar user ka text dala.
  newLi.textContent = taskText;

  // LINE 3: `taskList.appendChild(newLi)`
  //   YE LINE SABSE ZAROORI HAI: Ye memory wale <li> ko asli HTML DOM tree ke
  //   <ul> ke andar aakhri child banake chipka deti hai -> tab screen pe dikhta hai!
  taskList.appendChild(newLi);

  // LINE 4: `taskInput.value = ""`
  //   YE LINE KYUN HAI? Better UX! Task add hone ke baad input box khali ho jaye
  //   taki user ko manually backspace na dabana pade.
  taskInput.value = "";

  // FUTURE USE CASE:
  //   Todo app, Chat app mein naya message add karna, E-commerce mein product cards
  //   render karna (API se 20 products aaye to loop chalake 20 cards createElement se banao).
});

removeLastBtn.addEventListener("click", function () {
  // YE `taskList.lastElementChild` KYUN HAI? (DOM Traversal)
  //   `lastChild` use karte to HTML ke whitespace/newline (text node) mil sakta tha.
  //   `lastElementChild` sirf asli HTML tag (last <li>) deta hai!
  // YE `if (lastItem)` CHECK KYUN HAI?
  //   Agar saare tasks delete ho chuke hain to `lastElementChild` `null` hoga.
  //   Bina check ke `null.remove()` crash kar dega!
  const lastItem = taskList.lastElementChild;
  if (lastItem) {
    lastItem.remove();
  } else {
    alert("List pehle se khali hai!");
  }
});


// =============================================================================
// STEP 5: EVENT DELEGATION & data-* ATTRIBUTES (Bahut Important Concept!)
// =============================================================================
const productContainer = document.getElementById("productContainer");
const cartOutput = document.getElementById("cartOutput");

// YE EVENT PARENT (`productContainer`) PE KYUN LAGAYA, HAR BUTTON PE KYUN NAHI?
//   Socho agar page pe 500 products hain (ya baad mein naye products API se aaye).
//   1) 500 alag-alag event listeners memory kharab karenge.
//   2) Jo button JS se baad mein add hoga, uspe purana loop listener nahi lagega.
//   Event Delegation mein child pe click hota hai aur event BUBBLE hoke parent
//   tak aata hai. Ek hi parent listener sab handle kar leta hai!
productContainer.addEventListener("click", function (event) {
  // YE `event.target` KYA HAI?
  //   `event` object browser khud bhejta hai click ki poori detail ke saath.
  //   `event.target` batata hai ki EXACT kaunsa element click hua (button ya div khali jagah).
  // YE `.closest(".buy-btn")` ya `.matches(".buy-btn")` KYUN HAI?
  //   Agar user ne buttons ke beech khali space (div) pe click kar diya to code
  //   nahi chalna chahiye! Sirf tab chale jab click `.buy-btn` par ho.
  const clickedBtn = event.target.closest(".buy-btn");
  if (!clickedBtn) return;

  // YE `dataset.id` / `getAttribute("data-id")` KYUN HAI?
  //   HTML mein button ke andar extra hidden info rakhne ke liye `data-*` banate hain
  //   (jaise product id = 101). JS mein `clickedBtn.dataset.id` se turant mil jata hai!
  const id = clickedBtn.dataset.id;
  const name = clickedBtn.dataset.name;

  cartOutput.textContent = `Cart mein add hua -> ID: ${id}, Product: ${name}`;
  cartOutput.style.color = "#38bdf8";

  // FUTURE USE CASE:
  //   E-commerce Add to Cart / Remove from Cart, Todo app mein har item ka Delete
  //   button, Table ke har row ka Edit/Delete action.
});


// =============================================================================
// STEP 6: FORM SUBMIT & event.preventDefault()
// =============================================================================
const loginForm = document.getElementById("loginForm");
const usernameInput = document.getElementById("usernameInput");
const formOutput = document.getElementById("formOutput");

// YE `"submit"` EVENT FORM PE KYUN LAGATE HAIN, BUTTON PE KYUN NAHI?
//   Form pe `"submit"` lagane se dono case handle hote hain:
//   (a) User button click kare, YA (b) User input mein Enter dabaye!
loginForm.addEventListener("submit", function (event) {
  // YE `event.preventDefault()` KYUN HAI? (MOST IMPORTANT!)
  //   HTML <form> ka default behavior hai submit hote hi POORA PAGE RELOAD karna
  //   aur URL mein ?data bhejna. Page reload hua to tumhara saara JS state aur
  //   console ud jayega! `preventDefault()` browser ka default reload rokta hai
  //   taki hum JS se validation aur fetch() API call khud handle kar sakein.
  event.preventDefault();

  const name = usernameInput.value.trim();
  if (!name) {
    formOutput.textContent = "Naam khali nahi ho sakta!";
    formOutput.style.color = "#f87171";
    return;
  }

  formOutput.textContent = `Welcome ${name}! Form bina page reload huye submit hua.`;
  formOutput.style.color = "#4ade80";
  loginForm.reset(); // Form ke saare inputs ek saath clear karne ka shortcut!

  // FUTURE USE CASE:
  //   Login/Signup forms, Contact forms, Checkout address forms, React/Next.js forms.
});


// =============================================================================
// STEP 7: CUSTOM EVENTS (CustomEvent + dispatchEvent) & BOM (window)
// =============================================================================
// YE CUSTOM EVENT KYUN BANATE HAIN?
//   Bade apps mein maan lo ek "Cart" module hai aur ek "Navbar Badge" module hai.
//   Cart ko Navbar ke internal code se koi matlab nahi — Cart sirf ek signal
//   bhej dega: "levelUp" ya "cartUpdated", aur jo sun raha hai wo khud update hoga!
let points = 0;
let clickCount = 0;
const levelUpBtn = document.getElementById("levelUpBtn");
const pointsOutput = document.getElementById("pointsOutput");

// 1) Custom event sunne wala listener lagaya `document` par
document.addEventListener("playerLevelUp", function (event) {
  // `event.detail` mein woh custom data aata hai jo humne bheja tha!
  alert(`LEVEL UP! Total Points: ${event.detail.totalPoints}`);
});

// 2) Button click pe condition check karke custom event fire (`dispatchEvent`) kiya
levelUpBtn.addEventListener("click", function () {
  points += 50;
  clickCount += 1;
  pointsOutput.textContent = `Points: ${points} (Clicks: ${clickCount}/5)`;

  if (clickCount === 5) {
    const levelEvent = new CustomEvent("playerLevelUp", {
      detail: { totalPoints: points },
    });
    document.dispatchEvent(levelEvent);
    clickCount = 0;
  }
});

// BOM (Browser Object Model) Example: `window` browser ki window ko control karta hai
// (`document` bhi `window.document` ka hissa hai)
const windowSizeOutput = document.getElementById("windowSizeOutput");

function updateWindowSize() {
  windowSizeOutput.textContent = `Browser Window Size (BOM): ${window.innerWidth}px x ${window.innerHeight}px`;
}

// Jab user browser window chhota/bada karega to ye chalega:
window.addEventListener("resize", updateWindowSize);
