import {words} from "./assets/words";

export function getRandomWord() {
    const randomIndex = Math.floor(Math.random() * words.length);
    return words[randomIndex];
}

export function getFarewellText(language) {
    const options = [
        `Farewell, ${language}`,
        `Adios, ${language}`,
        `C Ya, ${language}`,
        `We'll miss you, ${language}`,
        `Oh no, not ${language}!`,
        `${language} bites the dust`,
        `${language} is gone!`,
        `The end of ${language} era`,
        `Into the sunset, ${language}`,
        `${language}, it's been real`,
        `Hasta la vista, ${language}`,
        `${language} has left`
    ];

    const randomIndex = Math.floor(Math.random() * options.length);
    return options[randomIndex];
}