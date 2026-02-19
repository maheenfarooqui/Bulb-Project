// function clickMe(){
//     Swal.fire({
//   title: "Hello World",
//   width: 600,
//   padding: "3em",
//   color: "#716add",
//   background: "#fff url(/images/trees.png)",
//   backdrop: `
//     rgba(0,0,123,0.4)
//     url("/images/nyan-cat.gif")
//     left top
//     no-repeat
//   `
// });
// }
// function changMe(){
//     Swal.fire({
//   title: "welcome to my world",
//   width: 600,
//   padding: "3em",
//   color: "#716add",
//   background: "#fff url(/images/trees.png)",

// });
// }

function onBulb() {
  document.getElementById("bulb").src =
    "https://www.w3schools.com/js/pic_bulbon.gif";
}

function offBulb() {
  document.getElementById("bulb").src =
    "https://www.w3schools.com/js/pic_bulboff.gif";
}
