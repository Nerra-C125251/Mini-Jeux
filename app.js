//Le QUIZ
//le programme pose des questions dans un prompt et le joueur répond aux questions , après chaque question répondue le programme signale au joueur si il s’est trompé ou s’il a répondu juste et son score évolue. A la fin de la partie le score du joueur est affiché avec un petit message de félicitations.

//Initier le score à 0
let score=0;
//Créer une liste de questions
let questions=[
    "Que faire quand on est malade ?",
    "Combien font 3+4 ?",
    "Quelle est la couleur du ciel quand il fait beau ? (Sans majuscule)",
    "Quel mot-clé crée une varaible modifiable en JS ? (Sans majuscule)"
]
//Créer une liste de réponses
let reponses=[
    "aller voir un médecin",
    "7",
    "bleu",
    "let",
]
/*-----------------------------------
Pour chaque question de la liste:
Afficher la question avec le prompt et récupérer la réponse du joueur.
Si la réponse est égale strictement à la bonne réponse:
Ajouter 1 au score
afficher une alerte bonne réponse
Sinon:
Afficher une alrte rater
------------------------------------*/
for (let i = 0; i <= questions.length -1; i++) {
  let reponseJoueur = prompt(questions[i]);

  if (reponseJoueur === reponses[i]) {
    score = score + 1;
    alert(`Bravo, bonne réponse ! Score actuel ${score}`);
  } else {
    alert(`Dommage ! La bonne réponse était : ${reponses[i]}`);
  }
}
//Afficher une alerte pour la partie terminée et qui affiche le score total.
alert(`Partie terminée ! Ton score final est de ${score} / ${questions.length}. Félicitations !`);