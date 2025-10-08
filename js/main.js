const quotes = [
      ' "You miss 100% of the shots you dont take" --Wayne Gretzy ',

     "“You've gotta dance like there's nobody watching,Love like you'll never be hurt,Sing like there's nobody listening,And live like it's heaven on earth.”",

      "“Two things are infinite: the universe and human  stupidity; I'm not sure about  universe.” about― Albert Einstein",

      "“So many books, so little time.”― Frank Zappa",
      "“A room without books is like a body without a soul.”― Marcus Tullius Cicero",
      "“You've gotta dance like there's nobody watching,Love like you'll",
      " never be hurt,Sing like there's nobody listening,And live like it's heaven on earth.”",
      "“You only live once, but if you do it right, once is enough.”― Mae West"
    ];


    // function generateQuote() {
    //   const randomIndex = Math.floor(Math.random() * quotes.length);
    //   document.getElementById("quote").innerText = quotes[randomIndex];
    // }



let lastIndex = -1;

    function generateQuote() {
      let randomIndex;
      do {
        randomIndex = Math.floor(Math.random() * quotes.length);
      } while (randomIndex === lastIndex);

      lastIndex = randomIndex;
      document.getElementById("quote").innerHTML = quotes[randomIndex]; // لازم innerHTML عشان <br>
    }

     
    