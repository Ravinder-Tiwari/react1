// var elem = React. createElement("elem",{properties},"heu heloo");




// var h1 = React. createElement("h1",{id:"heading  "},"heu heloo");
// var h2 = React. createElement("h2",null," heloo");
// var div = React. createElement("div",{id:"parent",class:"elem"}, [h1,h2]);
// var root = ReactDOM.createRoot(document.querySelector(".container"))
// root.render(div)



function h1(){
    return React. createElement("h1",{id:"heading  "},"heu heloo");
}

var root = ReactDOM.createRoot(document.querySelector(".container"))
root.render(h1())