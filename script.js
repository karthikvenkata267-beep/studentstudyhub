 
/* SEARCH SUBJECTS */

function searchSubjects() {

    let input = document
        .getElementById("search")
        .value.toLowerCase()
        .trim();

    let cards = document.querySelectorAll(".card");

    let found = 0;

    cards.forEach(function(card) {

        let text = card.innerText.toLowerCase();

        if (text.includes(input)) {

            card.style.display = "block";
            found++;

        } else {

            card.style.display = "none";

        }

    });

    let message = document.getElementById("no-results");

    if (found === 0) {
        message.style.display = "block";
    } else {
        message.style.display = "none";
    }
}


/* EXPLORE SUBJECT */

function openSubject(code, name) {

    alert(
        "Subject Code: " + code +
        "\nSubject Name: " + name +
        "\n\nStudy materials coming soon!"
    );

}


/* LOGIN BUTTON */

function showLogin() {

    alert(
        "Student Login Page Coming Soon!"
    );

}


/* OTHER SECTIONS */

function showMessage(section) {

    alert(
        section + " section coming soon!"
    );

}

/* SEARCH PDF NOTES */

function filterNotes() {

    let input = document
        .getElementById("notesSearch")
        .value.toLowerCase();

    let cards = document.querySelectorAll(
        ".material-card"
    );

    let found = 0;

    cards.forEach(function(card) {

        let text = card.innerText.toLowerCase();

        if (text.includes(input)) {

            card.style.display = "block";
            found++;

        } else {

            card.style.display = "none";

        }

    });

    document.getElementById("notesEmpty").style.display =
        found === 0 ? "block" : "none";
}
