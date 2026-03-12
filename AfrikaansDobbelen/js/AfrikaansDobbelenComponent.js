/***********************************
Deze klasse vormt de lijm tussen ons domein (Dobbelsteen) en de HTML pagina
als de gebruiker iets wijzigt op de html pagina gaat het domein aangesproken worden en de
web pagina aangepast worden. Voorbeeld: de gebruiker rolt de dobbelsteen
De AfrikaansDobbelenComponent gaat de methode rol aanspreken in de domeinklasse Dobbelsteen
*/

import Speler from './Speler.js';
import Spel from './Spel.js';

export default class AfrikaansDobbelenComponent {
  #spel;
  constructor() {
    const spelersNamen = this.#geefSpelers();
    this.#spel = new Spel(spelersNamen); //instantiatie domein
    //interactiviteit instellen
    document.getElementById('play').onclick = (event) => {
      if (event.target.value === 'Rol dobbelstenen') {
        this.#spel.speel();
        event.target.value = 'Volgende speler';
        this.#toHtml();
      } else {
        this.#spel.bepaalVolgendeSpeler();
        event.target.value = 'Rol dobbelstenen';
        this.#toHtml();
      }
    };
    document.getElementById('scorebord').onclick = () => {
      alert(this.#spel.scoreOverzicht);
    };
    this.#toHtml();
  }

  #toHtml() {
    //destructuring
    const {
      spelerAanzet: { naam, score, dobbelstenen },
      heeftWinnaar,
    } = this.#spel;
    //naam van speler weergeven, maak gebruik van innerText
    document.getElementById('speler').innerText = `Speler: ${naam}`;
    //score weergeven
    document.getElementById('score').innerText = `Score: ${score}`;
    //alle dobbelstenen weergeven
    for (let i = 0; i < Speler.aantalDobbelstenen; i++) {
      document.getElementById(i + 1).src =
        `./images/Dice${dobbelstenen[i].aantalOgen}.png`;
    }
    if (heeftWinnaar) {
      alert(`Proficiat ${naam}, je bent de winnaar`);
      document.getElementById('play').disabled = true;
    }
  }

  #geefSpelers() {
    //retourneert een array met de spelersnamen
    //prompt naar het aantal spelers
    const aantalSpelers = Number(prompt('Geef aantal spelers'));
    //vraag voor elke speler de naam op
    const spelersNamen = [];
    for (let i = 0; i < aantalSpelers; i++) {
      spelersNamen.push(prompt(`Geef naam speler ${i + 1}`));
    }
    return spelersNamen;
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
