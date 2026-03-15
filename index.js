const quotebutton=document.querySelector("#newquote");
const display=document.querySelector("h2");
const displayauthor=document.querySelector("h3");

quotebutton.addEventListener(`click`,displayquote);

async function displayquote(){
    let data=null;
    try{
        const response= await fetch("https://dummyjson.com/quotes?limit=100&skip=10")
        const DATA= await response.json();
        data=DATA;
    }
    catch{
        alert(`Cannot fetch new quote`);
    }
    let randomindex=Math.floor(Math.random()*100);
    display.textContent="\""+ data.quotes[randomindex].quote+"\"";
    displayauthor.textContent=data.quotes[randomindex].author;


    
}
displayquote();


const tweetbutton=document.getElementById("tweet");
tweetbutton.addEventListener(`click`,tweetit);
function tweetit(){
    let tweetText=display.textContent;
    let url=`https://twitter.com/intent/tweet?text=${encodeURIComponent(tweetText)}`
    window.open(url, "_blank");
}