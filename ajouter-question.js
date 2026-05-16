document.getElementById('add-proposition').addEventListener('click', () => {
    const div = document.createElement('div');
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    const input = document.createElement('input');
    input.type = 'text';
    input.placeholder = 'Texte de la proposition';
    input.required = true;
    div.appendChild(checkbox);
    div.appendChild(input);
    document.getElementById('propositions').appendChild(div);
});

document.getElementById('form-question').addEventListener('submit', function(e) {
    e.preventDefault();
    const nomExamen = document.getElementById('nomExamen').value;
    const proprietaire = document.getElementById('proprietaire').value;
    const enonce = document.getElementById('enonce').value;
    const dureeQuestion = document.getElementById('dureeQuestion').value;
    const points = document.getElementById('points').value;
    const propositions = [];
    document.querySelectorAll('#propositions div').forEach(div => {
        const checkbox = div.querySelector('input[type="checkbox"]');
        const inputText = div.querySelector('input[type="text"]');
        propositions.push({
            texte: inputText.value,
            estCorrecte: checkbox.checked
        });
    });
    const key = 'examens_' + proprietaire;
    const examens = JSON.parse(localStorage.getItem(key)) || [];
    const examen = examens.find(e => e.nom === nomExamen);
    if (!examen) {
        alert('Examen non trouvé !');
        return;
    }
    const question = {
        enonce: enonce,
        duree: dureeQuestion,
        points: points,
        propositions: propositions
    };
    examen.questions.push(question);
    localStorage.setItem(key, JSON.stringify(examens));
    alert('Question ajoutée avec succès !');
    this.reset();
    document.getElementById('propositions').innerHTML = '';
});