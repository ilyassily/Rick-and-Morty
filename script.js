function buscarPersonaje(){

    let nom = document.getElementById("nom").value;
    let resultat = document.getElementById("resultat");

    resultat.innerHTML = "Carregant...";

    fetch("https://rickandmortyapi.com/api/character/?name=" + nom)
    .then(res => res.json())
    .then(data => {

        if(!data.results){
            resultat.innerHTML = "Cap personatg trobat";
            return;
        }

        let p = data.results[0];

        resultat.innerHTML = `
            <h2>${p.name}</h2>
            <img src="${p.image}">
            <p><b>Espàcie:</b> ${p.species}</p>
            <p><b>Gènere:</b> ${p.gender}</p>
            <p><b>Origen:</b> ${p.origin.name}</p>`;
    })

    .catch(error => {
        resultat.innerHTML = "Cap personatge trobat";
    });
}