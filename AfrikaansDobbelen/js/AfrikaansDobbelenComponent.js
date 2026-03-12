import Speler from './Speler.js';
/***********************************
Deze klasse vormt de lijm tussen ons domein (Dobbelsteen) en de HTML pagina
als de gebruiker iets wijzigt op de html pagina gaat het domein aangesproken worden en de
web pagina aangepast worden. Voorbeeld: de gebruiker rolt de dobbelsteen
De AfrikaansDobbelenComponent gaat de methode rol aanspreken in de domeinklasse Dobbelsteen
*/

export default class AfrikaansDobbelen {
  #speler;
  constructor() {
    //1. domein instantieren
    this.#speler = new Speler('kirikou');
    //2. alle interacties gebruiker opvangen
    document.getElementById('play').onclick = () => {
      this.#speler.speel();
      this.#toHtml();
    };
    //3. weergave domein in html pagina
    this.#toHtml();
  }

  #toHtml() {
    document.getElementById('speler').innerText =
      `Speler: ${this.#speler.naam}`;
    document.getElementById('score').innerText = `Score: ${this.#speler.score}`;
    for (let i = 0; i < Speler.aantalDobbelstenen; i++) {
      document.getElementById(i + 1).src =
        `./images/Dice${this.#speler.dobbelstenen[i].aantalOgen}.png`;
    }
  }
}

/***************************************************************************************** */
/* onderstaand stukje code heb je pas in de laatste stap van de oefening nodig (zie opgave) */
/***************************************************************************************** */
// if (document.getElementById("play").value === "Rol dobbelstenen") {
//   document.getElementById("play").value = "Volgende speler";
//   document.getElementById("play").onclick = () => {
//     this.#spel.bepaalVolgendeSpeler();
//     this.toHtml();
//   };
// } else {
//   document.getElementById("play").value = "Rol dobbelstenen";
//   document.getElementById("play").onclick = () => {
//     this.#spel.speel();
//     this.toHtml();
//   };
// }
