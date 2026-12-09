const action1 = document.querySelector("#action1");
const action2 = document.querySelector("#action2");
const msg = document.querySelector("#message");
const cnt = document.querySelector("#count");
const title = document.querySelector("#title"); // Access title.

let count = 0;

function updateTitle() {

    // Basic-Change title based on rating.
    if (count == 3) {
        title.textContent = "Audience favorite!";
    } else {
        title.textContent = "Movie reviews";
    }

    // Prof-Add three stars to the title.
    title.textContent += ": ";
    for (let i = 0; i < 3; i++) {
        if (i < count) {
            title.textContent += "★";
        } else {
            title.textContent += "☆";
        }
    }
}

function addCount() {

    count++;

    if (!(count < 4)) {
        count = 1;
    }

    cnt.textContent = count;

    if (count == 1) {
        msg.textContent = "Skip";
    } else if (count == 2) {
        msg.textContent = "Maybe";
    } else if (count == 3) {
        msg.textContent = "Must watch";
    }

    updateTitle(); // Update title and stars.
}

function rst() {

    count = 0;
    msg.textContent = "Unrated";
    cnt.textContent = count;

    updateTitle(); // Reset title and stars.
}

action1.addEventListener("click", addCount);
action2.addEventListener("click", rst);