/**
 * Je déclare ma classe Document.
 * Je commence par le mot-clé class suivi du nom de ma classe.
 * Le nom de ma classe doit commencer obligatoirement par une MAJUSCULE.
 */
class Document {
    // Je déclare mon constructeur.
    constructor(titre, nombrePages, auteur) {
        // Je déclare mes propriétés.
        this.titre = titre;
        this.nombrePages = nombrePages;
        this.auteur = auteur;
    }

    // Je déclare ma méthode.
    description() {
        console.log("Le titre du document est : ",  this.titre);
        console.log("Le nombre de pages du document est : ", this.nombrePages);
        console.log("L'auteur du document est : ", this.auteur);
    
    }
};

// Je crée plusieurs instances de ma classe Document.

//document1 est une instance (un exemplaire) de la classe Document. Sons titre est "Le Petit Prince", son nombre de pages est 96 et son auteur est "Antoine de Saint-Exupéry".
let document1 = new Document("Le Petit Prince", 96, "Antoine de Saint-Exupéry");
document1.description();

//document2 est une instance (un exemplaire) de la classe Document. Sons titre est "1984", son nombre de pages est 328 et son auteur est "George Orwell".
let document2 = new Document("1984", 328, "George Orwell");
document2.description();