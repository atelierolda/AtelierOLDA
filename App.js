import React, { useState } from ‘react’;
import { Plus, Trash2, ShoppingBag, Pencil } from ‘lucide-react’;

export default function CatalogueCommande() {
const [produits, setProduits] = useState([
{ id: 1, nom: ‘Tasse Céramique - 01’, reference: ‘TC01’, image: ‘’, couleur: ‘’, quantite: 0 },
{ id: 2, nom: ‘Tasse Céramique - 02’, reference: ‘TC02’, image: ‘’, couleur: ‘’, quantite: 0 },
{ id: 3, nom: ‘Tasse Céramique - 03’, reference: ‘TC03’, image: ‘’, couleur: ‘’, quantite: 0 },
{ id: 4, nom: ‘Tasse Céramique - 04’, reference: ‘TC04’, image: ‘’, couleur: ‘’, quantite: 0 },
{ id: 5, nom: ‘Tasse Céramique - 05’, reference: ‘TC05’, image: ‘’, couleur: ‘’, quantite: 0 },
{ id: 6, nom: ‘Tasse Céramique - 06’, reference: ‘TC06’, image: ‘’, couleur: ‘’, quantite: 0 },
{ id: 7, nom: ‘Tasse Céramique - 07’, reference: ‘TC07’, image: ‘’, couleur: ‘’, quantite: 0 },
{ id: 8, nom: ‘Tasse Céramique - 08’, reference: ‘TC08’, image: ‘’, couleur: ‘’, quantite: 0 },
{ id: 9, nom: ‘Tasse Céramique - 09’, reference: ‘TC09’, image: ‘’, couleur: ‘’, quantite: 0 },
{ id: 10, nom: ‘Tasse Céramique - 10’, reference: ‘TC10’, image: ‘’, couleur: ‘’, quantite: 0 }
]);

const [modeEdition, setModeEdition] = useState(false);
const [nomClient, setNomClient] = useState(’’);
const [emailClient, setEmailClient] = useState(’’);
const [panierOuvert, setPanierOuvert] = useState(false);
const [emailEntreprise, setEmailEntreprise] = useState(‘contact@atelier-olda.com’);
const [logo, setLogo] = useState(’’);

const ajouterProduit = () => {
const nouveauNumero = produits.length + 1;
setProduits([…produits, {
id: Date.now(),
nom: `Tasse Céramique - ${nouveauNumero.toString().padStart(2, '0')}`,
reference: `TC${nouveauNumero.toString().padStart(2, '0')}`,
image: ‘’,
couleur: ‘’,
quantite: 0
}]);
};

const supprimerProduit = (id) => {
if (confirm(‘Supprimer ce produit ?’)) {
setProduits(produits.filter(p => p.id !== id));
}
};

const updateProduit = (id, field, value) => {
setProduits(produits.map(p =>
p.id === id ? { …p, [field]: value } : p
));
};

const updateQuantite = (id, qte) => {
updateProduit(id, ‘quantite’, Math.max(0, parseInt(qte) || 0));
};

const handleImageUpload = (id, e) => {
const file = e.target.files[0];
if (file) {
const reader = new FileReader();
reader.onload = (event) => {
updateProduit(id, ‘image’, event.target.result);
};
reader.readAsDataURL(file);
}
};

const handleLogoUpload = (e) => {
const file = e.target.files[0];
if (file) {
const reader = new FileReader();
reader.onload = (event) => {
setLogo(event.target.result);
};
reader.readAsDataURL(file);
}
};

const totalArticles = produits.reduce((sum, p) => sum + p.quantite, 0);

const envoyerCommande = () => {
const panier = produits.filter(p => p.quantite > 0);

```
if (panier.length === 0) {
  alert('Votre panier est vide');
  return;
}

if (!nomClient || !emailClient) {
  alert('Veuillez remplir votre nom et email');
  return;
}

let contenu = `NOUVELLE COMMANDE ATELIER OLDA\n\n`;
contenu += `═══════════════════════════════════════════════════\n\n`;
contenu += `CLIENT\n`;
contenu += `Nom: ${nomClient}\n`;
contenu += `Email: ${emailClient}\n`;
contenu += `Date: ${new Date().toLocaleString('fr-FR')}\n\n`;
contenu += `═══════════════════════════════════════════════════\n\n`;
contenu += `DÉTAILS DE LA COMMANDE\n\n`;

panier.forEach((item, index) => {
  contenu += `${index + 1}. ${item.reference.replace('TC', 'MUG ')}\n`;
  contenu += `   Nom: ${item.nom}\n`;
  if (item.couleur) contenu += `   Couleur: ${item.couleur}\n`;
  contenu += `   Quantité: ${item.quantite}\n\n`;
});

contenu += `═══════════════════════════════════════════════════\n\n`;
contenu += `TOTAL: ${totalArticles} article(s)\n\n`;
contenu += `═══════════════════════════════════════════════════\n`;
contenu += `\nAtelier OLDA - Collection Mugs`;

const mailtoLink = `mailto:${emailEntreprise}?subject=Nouvelle commande - ${nomClient}&body=${encodeURIComponent(contenu)}`;
window.location.href = mailtoLink;
```

};

return (
<div className="min-h-screen bg-white">

```
  {/* Header Apple Style */}
  <div className="bg-white/95 backdrop-blur-xl border-b border-gray-200/50 sticky top-0 z-20">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex justify-between items-center">
      {/* Logo */}
      <div className="flex items-center gap-4">
        {logo ? (
          <img src={logo} alt="Atelier OLDA" className="h-10 w-auto" />
        ) : (
          <div className="h-10 w-10 bg-gradient-to-br from-amber-100 to-blue-100 rounded-lg flex items-center justify-center">
            <span className="text-xs font-bold text-gray-700">OLDA</span>
          </div>
        )}
        <h1 className="text-lg font-medium tracking-tight text-gray-900 hidden sm:block">Collection Mugs</h1>
      </div>
      
      <div className="flex items-center gap-3">
        {!modeEdition && (
          <button
            onClick={() => setPanierOuvert(true)}
            className="relative p-2.5 hover:bg-gray-100 rounded-full transition-colors"
          >
            <ShoppingBag size={22} className="text-gray-900" strokeWidth={1.5} />
            {totalArticles > 0 && (
              <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-xs font-semibold rounded-full w-5 h-5 flex items-center justify-center">
                {totalArticles}
              </span>
            )}
          </button>
        )}
        <button
          onClick={() => setModeEdition(!modeEdition)}
          className="px-4 py-2 text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors"
        >
          {modeEdition ? 'Terminer' : 'Modifier'}
        </button>
      </div>
    </div>
  </div>

  <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
    
    {/* Configuration en mode édition */}
    {modeEdition && (
      <div className="mb-8 space-y-4">
        <div className="bg-gray-50 rounded-2xl p-6 space-y-4">
          <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide">Configuration</h3>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Logo de l'entreprise</label>
            <label className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition">
              <Pencil size={16} className="text-gray-600" />
              <span className="text-sm text-gray-700">{logo ? 'Changer le logo' : 'Ajouter un logo'}</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleLogoUpload}
                className="hidden"
              />
            </label>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email de réception des commandes</label>
            <input
              type="email"
              value={emailEntreprise}
              onChange={(e) => setEmailEntreprise(e.target.value)}
              className="w-full px-4 py-2.5 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              placeholder="contact@atelier-olda.com"
            />
          </div>
        </div>
      </div>
    )}

    {/* Liste des produits */}
    <div className="space-y-1">
      {produits.map((produit, index) => (
        <div key={produit.id} className="bg-white hover:bg-gray-50/50 transition-colors border-b border-gray-100 last:border-0">
          
          <div className="flex items-center gap-4 py-4">
            
            {/* Photo */}
            <div className="relative w-24 h-24 flex-shrink-0 bg-gray-100 rounded-xl overflow-hidden group">
              {produit.image ? (
                <img 
                  src={produit.image} 
                  alt={produit.nom}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <span className="text-gray-300 text-xs font-medium">Photo</span>
                </div>
              )}
              
              {modeEdition && (
                <label className="absolute inset-0 bg-black/0 hover:bg-black/40 transition cursor-pointer flex items-center justify-center">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleImageUpload(produit.id, e)}
                    className="hidden"
                  />
                  <div className="opacity-0 group-hover:opacity-100 transition">
                    <div className="bg-white/95 rounded-full p-2.5 shadow-lg">
                      <Pencil size={16} className="text-gray-900" />
                    </div>
                  </div>
                </label>
              )}
            </div>

            {/* Informations */}
            <div className="flex-1 flex items-center justify-between gap-4">
              
              <div className="flex-1 space-y-1">
                {modeEdition ? (
                  <>
                    <input
                      type="text"
                      value={produit.reference}
                      onChange={(e) => updateProduit(produit.id, 'reference', e.target.value)}
                      className="w-full px-3 py-1.5 text-sm font-semibold text-gray-900 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    <input
                      type="text"
                      value={produit.couleur}
                      onChange={(e) => updateProduit(produit.id, 'couleur', e.target.value)}
                      placeholder="Couleur"
                      className="w-full px-3 py-1.5 text-xs text-gray-600 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </>
                ) : (
                  <>
                    <h3 className="text-base font-semibold text-gray-900 tracking-tight">
                      {produit.reference.replace('TC', 'MUG ')}
                    </h3>
                    {produit.couleur && (
                      <p className="text-sm text-gray-500">{produit.couleur}</p>
                    )}
                  </>
                )}
              </div>

              {/* Quantité */}
              {!modeEdition && (
                <div className="flex items-center gap-3">
                  <input
                    type="number"
                    min="0"
                    value={produit.quantite}
                    onChange={(e) => updateQuantite(produit.id, e.target.value)}
                    className="w-20 px-3 py-2 text-center bg-gray-50 border border-gray-300 rounded-lg text-sm font-medium focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                    placeholder="0"
                  />
                </div>
              )}

              {/* Supprimer */}
              {modeEdition && (
                <button
                  onClick={() => supprimerProduit(produit.id)}
                  className="text-red-600 hover:text-red-700 p-2 hover:bg-red-50 rounded-lg transition"
                >
                  <Trash2 size={18} strokeWidth={1.5} />
                </button>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>

    {/* Bouton ajouter */}
    {modeEdition && (
      <button
        onClick={ajouterProduit}
        className="mt-6 px-5 py-2.5 bg-gray-900 text-white text-sm font-medium rounded-full hover:bg-gray-800 transition flex items-center gap-2"
      >
        <Plus size={18} strokeWidth={2} />
        Ajouter un mug
      </button>
    )}
  </div>

  {/* Modal Panier Apple Style */}
  {panierOuvert && (
    <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="bg-white w-full sm:max-w-md sm:rounded-3xl rounded-t-3xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl">
        
        {/* Header */}
        <div className="bg-gray-50 px-6 py-4 flex justify-between items-center border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Panier</h2>
          <button
            onClick={() => setPanierOuvert(false)}
            className="text-gray-400 hover:text-gray-600 transition p-1"
          >
            <Plus size={24} className="rotate-45" strokeWidth={2} />
          </button>
        </div>

        {/* Contenu */}
        <div className="flex-1 overflow-y-auto p-6">
          {produits.filter(p => p.quantite > 0).length === 0 ? (
            <div className="text-center py-16 text-gray-400">
              <ShoppingBag size={56} className="mx-auto mb-4 opacity-20" strokeWidth={1.5} />
              <p className="text-sm font-medium">Votre panier est vide</p>
            </div>
          ) : (
            <div className="space-y-4">
              {produits.filter(p => p.quantite > 0).map(produit => (
                <div key={produit.id} className="flex items-center gap-4 pb-4 border-b border-gray-100 last:border-0">
                  
                  <div className="w-16 h-16 flex-shrink-0 bg-gray-100 rounded-lg overflow-hidden">
                    {produit.image ? (
                      <img 
                        src={produit.image} 
                        alt={produit.nom}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-gray-200"></div>
                    )}
                  </div>

                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 text-sm">
                      {produit.reference.replace('TC', 'MUG ')}
                    </h3>
                    {produit.couleur && (
                      <p className="text-xs text-gray-500 mt-0.5">{produit.couleur}</p>
                    )}
                  </div>

                  <div className="text-right">
                    <div className="text-sm font-medium text-gray-900">× {produit.quantite}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {produits.filter(p => p.quantite > 0).length > 0 && (
          <div className="border-t border-gray-200 p-6 space-y-4 bg-gray-50">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-gray-600">Total</span>
              <span className="text-lg font-semibold text-gray-900">{totalArticles} article{totalArticles > 1 ? 's' : ''}</span>
            </div>

            <input
              type="text"
              value={nomClient}
              onChange={(e) => setNomClient(e.target.value)}
              placeholder="Nom"
              className="w-full px-4 py-3 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
            />
            
            <input
              type="email"
              value={emailClient}
              onChange={(e) => setEmailClient(e.target.value)}
              placeholder="Email"
              className="w-full px-4 py-3 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
            />

            <button
              onClick={() => {
                envoyerCommande();
                setPanierOuvert(false);
              }}
              className="w-full py-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition font-medium text-sm"
            >
              Commander
            </button>
          </div>
        )}
      </div>
    </div>
  )}
</div>
```

);
}
