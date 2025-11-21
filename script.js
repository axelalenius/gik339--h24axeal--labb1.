
console.log(age)
/* Uppgift 2 */
{
/* Med const så kan du bara anropa variablen inom den blocket där den är deklarerad. deklerationen kan inte ändras varken innanför eller utanför scope.*/ 
   const name = "Axel"
   
/*Med var så kan du anropa skriva ut variablen oavsett vart i koden du är. ifall du anropar den innan deklerationen hittar den var men inte värdet som den innehåller*/
   var age = 30;

/* let kan bara anropas innanför scope{}, och du kan ändra den senare  */
   let city = "Falun";
   city = "Stockholm"; /* ändrar värdet på city variablen */
}
console.log(age); /* fungerar eftersom var är global inom filen */
/* console.log(name); fungerar inte eftersom vi är utanför scope */
/* console.log(city); fungerar inte eftersom let är block scoped */

/* Uppgift 3 */
console.log(NaN===NaN); /* NaN är inte lika med sig självt */
console.log(NaN==='n') 

/* "==" så kommer den pröva jämföra te.x en int med en sträng och värdet */
console.log(5 == `5`); 
console.log(5 == `6`); 



/* "===" så kommer den pröva jämföra både värde och datatyp */
console.log(5 === `5`);
console.log(5 === 5); 

/* == blir true eftersom null och undefined båda representerar "ingent värde" och === blir false eftersom de är olika typer */
console.log(null == undefined);
console.log(null === undefined)

/* Utvärderar uttryck till sant eller falskt, eftersom NBR inte är definierad så är värdet undefined = falsy */
let NBR;

let compere = (NBR) ? "Truty " : "Falsey";
console.log(compere);

/* NaN, "not a number", returneras när man prövar göra en icke matematiskt giltig operation, eller om man felaktigt prövar konvertera en sträng till ett tal */
console.log(NaN ? "Truty " : "Falsey");


/* Undifind, "inget värde är definerat än"  */
let undifindVar;

console.log(undifindVar);

/*  null, inget värde med mening */
let nullVar = null;

console.log(nullVar);



/* Upplgift 4 */
let name = "Erik";

console.log(name); /* Förblir så länge den inte ändras innan console.log */

 const greet = function(name)
{

  return"Hej, " + name + "!";
/*   console.log("Inuti funktionen " + name) denna raden kommer aldrig att köras eftersom den är efter return
*/   
}
let greetAxel = greet("Axel");

console.log(greetAxel);

name = "knut"/* Ger namnet en nytt värde som inte påverkar funktionen */

console.log(name)

/*Jag har skapat ett funktions uttryck, fördelen med den är att anropet måste komma efter deklarationen men kanske också nackdelen då det blir mindre flexsibelt*/
/* En funktionsdekleration kan du anropa även innan deklarationen */
/* Arrowfunktion är en kortare syntax för att skriva funktioner, "const fuktionsnamn = (parametrar) =>  innehåll */
/* En variabel är en behållare som man kan spara värden i */
/* En parameter är en variabel som används för att ta emot värden i en funktion */
/* Ett argument är det faktiska värdet som skickas till en funktion när den anropas */

 





