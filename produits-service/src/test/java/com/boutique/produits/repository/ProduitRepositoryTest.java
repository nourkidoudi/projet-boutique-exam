package com.boutique.produits.repository;

import com.boutique.produits.entity.Categorie;
import com.boutique.produits.entity.Produit;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;
import org.springframework.test.context.ActiveProfiles;

import java.util.List;

import static org.junit.jupiter.api.Assertions.*;

@DataJpaTest
class ProduitRepositoryTest {

    @Autowired
    private ProduitRepository produitRepository;

    @Autowired
    private CategorieRepository categorieRepository;

    @Test
    void testFindByCategorieId() {
        Categorie cat = Categorie.builder().nom("Cat1").build();
        cat = categorieRepository.save(cat);
        
        Produit p1 = Produit.builder().nom("P1").categorie(cat).build();
        produitRepository.save(p1);
        
        List<Produit> results = produitRepository.findByCategorieId(cat.getId());
        
        assertFalse(results.isEmpty());
        assertEquals("P1", results.get(0).getNom());
    }
}
