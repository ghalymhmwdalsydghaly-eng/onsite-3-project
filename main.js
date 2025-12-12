
const offers = document.querySelector('.offers-items');
const prev = document.querySelector('.prevbtn');
const next = document.querySelector('.nextbtn');
let index = 0;
function slide(to) {
    const total = offers.children.length;
    index = (index + to + total) % total;
    offers.style.transform = `translateX(-${index * 100}%)`;
}
next.onclick = () => slide(1);
prev.onclick = () => slide(-1);
setInterval(() => slide(1), 5000);
// -----------end offer---------//

let BtnClose = document.getElementById("close-btn");
let nextBtn = document.getElementById("next-btn");
let prevBtn = document.getElementById("prev-btn");
let BoxContainer = document.getElementById("boxCont");
let boxItem = document.getElementById("boxitem");
let images = document.querySelectorAll(".img-gallery-section img");
let indexx = 0;
let imagesArr = [];
for (let i = 0; i < images.length; i++) {
    imagesArr.push(images[i]);
}
let currentIndex = 0;
function showImage(index) {
    boxItem.style.backgroundImage = "url('" + imagesArr[index].src + "')";
}
for (let j = 0; j < imagesArr.length; j++) {
    (function (j) {
        imagesArr[j].addEventListener("click", function () {
            BoxContainer.style.display = "flex";
            currentIndex = j;
            showImage(currentIndex);
        });
    })(j);
}
BtnClose.addEventListener("click", function () {
    BoxContainer.style.display = "none";
});
nextBtn.addEventListener("click", function () {
    currentIndex++;
    if (currentIndex === imagesArr.length) {
        currentIndex = 0;
    }
    showImage(currentIndex);
});
prevBtn.addEventListener("click", function () {
    currentIndex--;
    if (currentIndex < 0) {
        currentIndex = imagesArr.length - 1;
    }
    showImage(currentIndex);
});
BoxContainer.addEventListener("click", function (event) {
    if (event.target === BoxContainer) {
        BoxContainer.style.display = "none";
    }
});

// ------------form validation js -------------//
document.getElementById("validation").addEventListener("submit", function (e) {
    e.preventDefault();

    let name = document.getElementById("nameof").value.trim();
    let email = document.getElementById("email").value.trim();
    let subject = document.getElementById("subject").value.trim();
    let message = document.getElementById("message").value.trim();

    let nameError = document.getElementById("p");
    let emailerror = document.getElementById("p1");
    let subjecterror = document.getElementById("p3");
    let messageerror = document.getElementById("p4");

    nameError.textContent = "";
    emailerror.textContent = "";
    subjecterror.textContent = "";
    messageerror.textContent = "";

    let Valid = true;

    if (name === "" || name.length < 3 || name.length > 15) {
        nameError.textContent = "Name must be 3–15 characters.";
        Valid = false;
    }

    if (email === "") {
        emailerror.textContent = "Please enter your email.";
        Valid = false;
    }

    if (subject !== "" && subject.length < 3) {
        subjecterror.textContent = "Subject must be at least 3 characters.";
        Valid = false;
    }

    if (message !== "" && message.length < 5) {
        messageerror.textContent = "Message must be at least 5 characters.";
        Valid = false;
    }

    if (Valid) {
        alert("Form submitted successfully!");
    }
});

// ------------form validation js -------------//


