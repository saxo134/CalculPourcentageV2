// script.js

/**
 * Calcule la variation en pourcentage entre une valeur de départ et une valeur d'arrivée.
 */
function calculerVariation() {
    // Récupérer les valeurs des champs de saisie
    const valeurInitiale = parseFloat(document.getElementById('valeurInitiale1').value);
    const valeurFinale = parseFloat(document.getElementById('valeurFinale1').value);
    const resultatElement = document.getElementById('resultat1');

    // Vérifier si les nombres sont valides
    if (isNaN(valeurInitiale) || isNaN(valeurFinale)) {
        resultatElement.textContent = "Veuillez entrer des nombres valides.";
        resultatElement.style.color = 'red';
        return;
    }
    
    if (valeurInitiale === 0) {
        resultatElement.textContent = "La valeur de départ ne peut pas être zéro.";
        resultatElement.style.color = 'red';
        return;
    }

    // Calculer le pourcentage de variation
    const variation = ((valeurFinale - valeurInitiale) / valeurInitiale) * 100;
    
    // Formater le résultat pour n'avoir que 2 décimales
    const variationArrondie = variation.toFixed(2);

    // Afficher le résultat
    if (variation > 0) {
        resultatElement.textContent = `Augmentation de ${variationArrondie} %`;
        resultatElement.style.color = 'green';
    } else if (variation < 0) {
        // On utilise Math.abs pour enlever le signe négatif pour l'affichage
        resultatElement.textContent = `Diminution de ${Math.abs(variationArrondie)} %`;
        resultatElement.style.color = 'orange';
    } else {
        resultatElement.textContent = "Aucune variation (0 %)";
        resultatElement.style.color = 'blue';
    }
}

/**
 * Applique un pourcentage d'augmentation ou de réduction à une valeur de départ.
 */
function appliquerPourcentage() {
    // Récupérer les valeurs des champs de saisie
    const valeurInitiale = parseFloat(document.getElementById('valeurInitiale2').value);
    const pourcentage = parseFloat(document.getElementById('pourcentage2').value);
    const resultatElement = document.getElementById('resultat2');

    // Vérifier si les nombres sont valides
    if (isNaN(valeurInitiale) || isNaN(pourcentage)) {
        resultatElement.textContent = "Veuillez entrer des nombres valides.";
        resultatElement.style.color = 'red';
        return;
    }

    // Calculer la valeur finale
    const valeurFinale = valeurInitiale * (1 + (pourcentage / 100));
    
    // Formater le résultat
    const valeurFinaleArrondie = valeurFinale.toFixed(2);

    // Afficher le résultat
    resultatElement.textContent = `Le résultat est : ${valeurFinaleArrondie}`;
    resultatElement.style.color = '#2c3e50'; // Couleur par défaut
}
