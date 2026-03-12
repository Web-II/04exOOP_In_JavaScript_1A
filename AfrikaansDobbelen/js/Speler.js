import Dobbelsteen from './Dobbelsteen.js';
export default class Speler {
  #naam;
  #score;
  #dobbelstenen = [];
  static aantalDobbelstenen = 5;

  constructor(naam) {
    this.#naam = naam;
    this.#score = 0;
    for (let i = 0; i < Speler.aantalDobbelstenen; i++) {
      this.#dobbelstenen.push(new Dobbelsteen());
    }
  }

  get naam() {
    return this.#naam;
  }
  get score() {
    return this.#score;
  }
  get dobbelstenen() {
    return this.#dobbelstenen;
  }

  speel() {
    for (const dobbelsteen of this.#dobbelstenen) {
      dobbelsteen.rol();
      if (dobbelsteen.aantalOgen === 1) this.#score += 100;
      else if (dobbelsteen.aantalOgen === 5) this.#score += 50;
    }
  }
}

