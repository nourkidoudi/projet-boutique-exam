package com.boutique.produits.service;

import com.boutique.produits.entity.Produit;
import com.boutique.produits.repository.ProduitRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ProduitService {
    private final ProduitRepository produitRepository;

    @Cacheable(value = "produits", key = "#categorieId != null ? #categorieId : 'all'")
    public List<Produit> getProduits(Long categorieId) {
        if (categorieId != null) {
            return produitRepository.findByCategorieId(categorieId);
        }
        return produitRepository.findAll();
    }

    public Produit getProduitById(Long id) {
        return produitRepository.findById(id).orElse(null);
    }

    @CacheEvict(value = "produits", allEntries = true)
    public Produit saveProduit(Produit produit) {
        return produitRepository.save(produit);
    }
}
