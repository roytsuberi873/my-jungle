// ===== משתנים =====

// אובייקט שמקשר בין מקש במקלדת לשם החיה
const keyToAnimal = {
    l: "lion",
    e: "elephant",
    m: "monkey",
    t: "tiger",
    p: "parrot",
    s: "snake",
    g: "giraffe"
};

// מוזיקת הרקע
const backgroundMusic = new Audio("sounds/background.mp3");
backgroundMusic.loop = true;    // מתנגנת שוב ושוב בלי הפסקה
backgroundMusic.volume = 0.15;  // עוצמה נמוכה (0 = שקט, 1 = מקסימום)


// ===== פונקציות =====

// פונקציה שמשמיעה את הקול של חיה ומדליקה את הכרטיס שלה
function playAnimal(animalName) {
    // יוצרים אובייקט סאונד מהקובץ של החיה, למשל sounds/lion.mp3
    const sound = new Audio("sounds/" + animalName + ".mp3");
    sound.play();

    // מוצאים את הכרטיס של החיה לפי ה-id שלה
    const card = document.getElementById(animalName);

    // מוסיפים את ה-class "playing" - הכרטיס נדלק בצהוב (מוגדר ב-CSS)
    card.classList.add("playing");

    // אחרי חצי שנייה מורידים את ה-class - הכרטיס חוזר לרגיל
    setTimeout(function () {
        card.classList.remove("playing");
    }, 500);
}

// פונקציה שמפעילה את מוזיקת הרקע
function startBackgroundMusic() {
    backgroundMusic.play().catch(function () {
        // דפדפנים חוסמים השמעת סאונד לפני שהמשתמש לחץ על משהו בדף.
        // אם ההשמעה נחסמה - ננסה שוב בלחיצה או בהקשה הראשונה של המשתמש.
        document.addEventListener("click", startBackgroundMusic, { once: true });
        document.addEventListener("keydown", startBackgroundMusic, { once: true });
    });
}


// ===== אירועים (Event Listeners) =====

// 1. לחיצה על חיה
const animals = document.querySelectorAll(".animal");   // כל הכרטיסים של החיות

// לולאה שעוברת על כל החיות ומוסיפה לכל אחת אירוע לחיצה
for (let i = 0; i < animals.length; i++) {
    animals[i].addEventListener("click", function () {
        playAnimal(animals[i].id);   // ה-id של הכרטיס הוא שם החיה
    });
}

// 2. לחיצה על מקש במקלדת
document.addEventListener("keydown", function (event) {
    // ========== דרישה 8: אלמנט שלא נלמד בכיתה - event.code ==========
    // event.code מחזיר את המקש הפיזי במקלדת (למשל "KeyL"), בלי קשר לשפה.
    // לעומת event.key, שמחזיר את האות שהוקלדה ולכן תלוי בשפת המקלדת:
    // במקלדת בעברית, לחיצה על L נותנת "ך" - והקוד לא היה מזהה את החיה.
    // כך המקשים עובדים גם כשהמקלדת על עברית.
    // מורידים את "Key" מההתחלה והופכים לאות קטנה: "KeyL" -> "l"
    const key = event.code.replace("Key", "").toLowerCase();
    // ====================================================================

    // בודקים אם המקש שנלחץ שייך לאחת החיות
    if (keyToAnimal[key]) {
        playAnimal(keyToAnimal[key]);
    }
});

// 3. מוזיקת רקע כשהעמוד נטען
window.addEventListener("load", startBackgroundMusic);