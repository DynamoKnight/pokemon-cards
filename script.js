//Global Variables
var bTypes = ["Images/bWhite.png","Images/bFire.png","Images/bBlue.png","Images/bGreen.png","Images/bPurple.png","Images/bYellow.png","Images/bOrange.png","Images/bMetal.png","Images/bDragon.png","Images/bBlack.png","Images/bPink.png"];
var types = ["Images/normalType.png","Images/fireType.png","Images/waterType.png","Images/leafType.png","Images/psycType.png","Images/elecType.png","Images/combatType.png","Images/metalType.png","Images/dragonType.png","Images/darkType.png","Images/fairyType.png"];

//Functions
$(function() {
    console.log( "ready!" );
    /*alert("hello");*/

  $("#Crewmate").css("font-family","arial");
  $("#Crewmate").on("click",function(event){
    console.log(this);
  });
});

var loadFile = function(event) {
	var image = document.getElementById('pokeImage');
	image.src = URL.createObjectURL(event.target.files[0]);
};
var loadStage = function(event) {
  var stage = document.getElementById('CustomStage');
  var evo = stage.options[stage.selectedIndex];
  document.getElementById("pokeEvo").innerHTML = evo.text;
};
var loadName = function(event) {
  var name = document.getElementById('CustomName').value;
  document.getElementById("pokeName").innerHTML = name;
};
var loadHP = function(event) {
  var hp = document.getElementById('CustomHP').value;
  document.getElementById("pokeHP").innerHTML = hp+" HP";
};
var loadType = function(event) {
  var type = document.getElementById('CustomType');
	var option = type.options[type.selectedIndex];
  var index = option.value.slice(4, 5);
  document.getElementById("Custom").style.backgroundImage = "url("+ bTypes[index] +")";
  document.getElementById('pokeType').src = types[index];
  /*alert(types[index]);*/
  /*alert(option.text);*/
};
var loadMeta = function(event) {
  var meta = document.getElementById('CustomMeta').value;
  document.getElementById("pokeMeta").innerHTML = meta;
};
var loadDam1 = function(event) {
  var dam = document.getElementById('CustomDam1').value;
  document.getElementById("pokeDam1").innerHTML = dam;
};
var loadMove1 = function(event) {
  var move = document.getElementById('CustomMove1').value;
  document.getElementById("pokeMove1").innerHTML = move;
};
var loadDesc1 = function(event) {
  var desc = document.getElementById('CustomDesc1').value;
  document.getElementById("pokeDesc1").innerHTML = desc;
};
var loadDam2 = function(event) {
  var dam2 = document.getElementById('CustomDam2').value;
  document.getElementById("pokeDam2").innerHTML = dam2;
};
var loadMove2 = function(event) {
  var move2 = document.getElementById('CustomMove2').value;
  document.getElementById("pokeMove2").innerHTML = move2;
};
var loadDesc2 = function(event) {
  var desc2 = document.getElementById('CustomDesc2').value;
  document.getElementById("pokeDesc2").innerHTML = desc2;
};

function cloud() {
  // Check if currency exists, if not, set it to 0
  if (localStorage.getItem("currency") === null) {
    localStorage.setItem("currency", 0);
  }
  
  var currentMoney = localStorage.getItem("currency");
  document.getElementsByClassName("money")[0].innerHTML = "$" + currentMoney;
}
cloud();
var currency; //globalized
function moneyMaker() {
  // Get the value and ensure it's a number (default to 0 if null)
  let currency = parseInt(localStorage.getItem("currency")) || 0;
  
  currency += 1;
  
  // Save it back
  localStorage.setItem("currency", currency);
  
  // Update the UI
  document.getElementsByClassName("money")[0].innerHTML = "$" + currency;
}

function purchase(cardId) {
  let currency = parseInt(localStorage.getItem("currency")) || 0;

  if (currency >= 20) {
    currency -= 20;
    localStorage.setItem("currency", currency); // Save the new balance
    
    var slctCard = document.getElementById(cardId);
    slctCard.style.filter = "grayscale(100%)";
    
    document.getElementsByClassName("money")[0].innerHTML = "$" + currency;
    document.getElementsByClassName("costBtn")[0].removeAttribute("onclick");
  } else {
    alert("Not enough money!");
  }
}

function printDiv() {
 	var divContent = document.getElementById("Custom");
 	var windows = window.open('', '', 'height=400, width=400');
 	windows.document.write(divContent);
 	windows.document.close();
 	windows.print();
}
