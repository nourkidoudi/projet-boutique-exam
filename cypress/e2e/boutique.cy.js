describe('Test E2E - Parcours Client', () => {
  const API_GATEWAY = 'http://localhost:8090';

  it('devrait récupérer les catégories, produits et avis via la Gateway', () => {
    // 1. Liste des catégories
    cy.request(`${API_GATEWAY}/api/categories`).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.have.length.at.least(1);
      const catId = response.body[0].id;

      // 2. Produits d'une catégorie
      cy.request(`${API_GATEWAY}/api/produits?categorieId=${catId}`).then((resProduits) => {
        expect(resProduits.status).to.eq(200);
        if (resProduits.body.length > 0) {
          const prodId = resProduits.body[0].id;

          // 3. Avis du produit
          cy.request(`${API_GATEWAY}/api/avis/${prodId}`).then((resAvis) => {
            expect(resAvis.status).to.eq(200);
            expect(resAvis.body).to.be.an('array');
          });
        }
      });
    });
  });
});
