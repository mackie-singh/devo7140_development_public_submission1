/**
 * IMPORTS
 * Keep track of external modules being used
 * */

/**
 * CONSTANTS
 * Define values that don't change e.g. page titles, URLs, etc.
 * */
/**
 * VARIABLES
 * Define values that will change e.g. user inputs, counters, etc.
 * */
/**
 * FUNCTIONS
 * Group code into functions to make it reusable
 * */
/**
 * EVENT LISTENERS
 * The code that runs when a user interacts with the page
 * */
// when the page fully load

import { fetchGetData } from "./modules/getData.js";

document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById("community-list");

    fetchGetData(
        "https://damp-castle-86239-1b70ee448fbd.herokuapp.com/decoapi/community/",
        {
            student_number: "s4584039",
            uqcloud_zone_id: "e4d6f983",
        }
    ).then((data) => {
        console.log("Community data fetched:", data); // **ADD THIS**

        if (!data) {
            container.innerHTML =
                '<p class="text-danger">Unable to load community members.</p>';
            return;
        }

        data.forEach((member) => {
            console.log("Member object:", member); // **ADD THIS TOO**

            const card = document.createElement("article");
            card.className = "community-card";

            const photoHTML = member.photo
                ? `<img src="${member.photo}" alt="Photo of ${
                      member.name || "Community member"
                  }" class="community-photo" />`
                : "";

            const emailHTML =
                member.email !== undefined && member.email !== ""
                    ? `<p class="community-email"><strong></strong> <a href="mailto:${member.email}">${member.email}</a></p>`
                    : `<p class="community-email"><em>Email not provided</em></p>`;

            card.innerHTML = `
        <div class="community-card-body">
          ${photoHTML}
          <div class="community-content">
            <h3 class="community-name">${member.name || "Unnamed Creator"}</h3>
            <p class="community-message">${
                member.message || "No message provided."
            }</p>
            ${emailHTML}
          </div>
        </div>
      `;

            container.appendChild(card);
        });
    });
});
