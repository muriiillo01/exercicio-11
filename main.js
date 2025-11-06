async function chamar() {
    const id = Math.floor(Math.random() * 50);
    const resposta = `https://api.disneyapi.dev/characters/${id}`;
    
    const resp = await fetch(resposta);
    const obj = await resp.json();
    const person = obj.data;
    
    document.getElementById(
        "personagem"
    ).innerHTML = `<img src="${person.imageUrl}" alt="${person.name}">`; innerHTML  = `Nome do personagem: ${person.name}`;
    document.getElementById("meuBotão").addEventListener("click", chamar);
}

chamar();