let orszagok = []

fetch('https://api.sampleapis.com/countries/countries')
    .then(response => response.json())
    .then(data =>{
        console.log(data);
        orszagok = data;
        megjelenit(orszagok)
    })


function megjelenit(orszagok){
    orszagok.forEach(element => {
        const div = document.createElement("div");
        div.className = "card";
        div.innerHTML = `
        <img src = "${element.media.flag}" alt="${element.name}">
        <p>${element.name}</p>
        `
        document.getElementById("container").appendChild(div);
    });
}