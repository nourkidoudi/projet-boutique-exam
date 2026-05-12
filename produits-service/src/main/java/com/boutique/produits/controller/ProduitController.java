package com.boutique.produits.controller;

import com.boutique.produits.entity.Produit;
import com.boutique.produits.service.ProduitService;
import io.swagger.v3.oas.annotations.Operation;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/produits")
@RequiredArgsConstructor
public class ProduitController {
    private final ProduitService produitService;

    @GetMapping
    @Operation(summary = "Liste tous les produits ou par catégorie")
    public List<Produit> getProduits(@RequestParam(required = false) Long categorieId) {
        return produitService.getProduits(categorieId);
    }

    @GetMapping("/{id}")
    @Operation(summary = "Détail d'un produit")
    public ResponseEntity<Produit> getProduitById(@PathVariable Long id) {
        Produit produit = produitService.getProduitById(id);
        return produit != null ? ResponseEntity.ok(produit) : ResponseEntity.notFound().build();
    }

    @PostMapping
    @Operation(summary = "Crée un produit")
    public Produit createProduit(@RequestBody Produit produit) {
        return produitService.saveProduit(produit);
    }
}
