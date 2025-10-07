const user = "contact";
const domain = "theas.design";
const email = `${user}@${domain}`;

// Vybere všechny prvky s třídou "email-address"
const emailLinks = document.getElementsByClassName("email-address");

// Iterace přes všechny prvky
for (let i = 0; i < emailLinks.length; i++) {
  // Nastaví text odkazu
  emailLinks[i].textContent = email;

  // Přidá klikací funkci
  emailLinks[i].addEventListener("click", function (e) {
    e.preventDefault();
    window.open(`mailto:${email}`, "_blank", "noopener,noreferrer");
  });
}
