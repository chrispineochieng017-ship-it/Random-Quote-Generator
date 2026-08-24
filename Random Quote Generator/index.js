const quotes = [
"The only way to do grat work is to Love what you do.",
"Life is what happens when you are busy making other plans.",
"The future belongs to those who believe in the beauty  of their dreams.",
"It does not matter how slowly you go as long as you do not.",
"In the end, it's not the years in your life that count. It's the life in your years.",
"The purporse of our lives is to be happy.",
"Get busy living or get busy dying.",
"You only live once, but if you do it right, once is enough.",
"Many of life's failures are people who did not realise how close they were to success when they gave up.",
"If you want to live a happy life, tie it to a goal, not to people or things.",
] 

const usedIndexes = new Set()
const quoteElement = document.getElementById("quote")

function generateQuote() {
    if (usedIndexes.size === quotes.length) {
        usedIndexes.clear()
    }

    let randomIndex
    do {
        randomIndex = Math.floor(Math.random() * quotes.length)
    } while (usedIndexes.has(randomIndex))

    usedIndexes.add(randomIndex)
    quoteElement.textContent = quotes[randomIndex]
}