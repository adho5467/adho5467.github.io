

const QuoteButton = document.querySelector('#js-new-quote');
QuoteButton.addEventListener('click', getQuote);
const apiEndpoint = "https://trivia.cyberwisp.com/getrandomchristmasquestion";

async function getQuote(){
    console.log("button click");

    try{
        const response = await fetch(apiEndpoint);
        if(!response.ok){
            throw new Error("error");
        }

        const result = await response.json();
        console.log(result);
        displayQuote(result.question);
    } catch(error){
        console.log("fetch failed");
        alert("fetch failed");
    }
}

function displayQuote(quote){
    const quoteText = document.querySelector('#js-quote-text');
    quoteText.textContent = quote;
}

getQuote();