import Speler from './Speler.js';
export default class Spel {
  #spelers = [];
  #spelerAanzet;
  constructor(spelersnamen) {
    //spelersnamen is een array
    //per spelersnaam een speler aanmaken
    for (const naam of spelersnamen) {
      this.#spelers.push(new Speler(naam));
    }
    //spelerAanzet instellen
    this.#spelerAanzet = this.#spelers[0];
  }
  get aantalSpelers() {
    return this.#spelers.length;
  }
  get heeftWinnaar() {
    //alle spelers overlopen en kijken of score > 500
    for (const speler of this.#spelers) {
      if (speler.score >= 500) return true;
    }
    return false;
  }

  get scoreOverzicht() {
    //score per speler
    let overzicht = '';
    for (const speler of this.#spelers) {
      overzicht += `${speler.naam}: ${speler.score}\n`;
    }
    return overzicht;
  }

  get spelerAanzet() {
    return this.#spelerAanzet;
  }
  speel() {
    //spelerAanzet speelt
    if (!this.heeftWinnaar) {
      this.#spelerAanzet.speel();
    }
  }
  bepaalVolgendeSpeler() {
    //stel de spelerAanzet in
    if (!this.heeftWinnaar) {
      const index =
        (this.#spelers.indexOf(this.#spelerAanzet) + 1) % this.#spelers.length;
      this.#spelerAanzet = this.#spelers[index];
    }
  }
}

