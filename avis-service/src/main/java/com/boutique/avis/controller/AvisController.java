package com.boutique.avis.controller;

import com.boutique.avis.entity.Avis;
import com.boutique.avis.service.AvisService;
import io.swagger.v3.oas.annotations.Operation;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/avis")
@RequiredArgsConstructor
public class AvisController {
    private final AvisService avisService;

    @GetMapping("/{produitId}")
    @Operation(summary = "Liste les avis d'un produit")
    public List<Avis> getAvisByProduit(@PathVariable Long produitId) {
        return avisService.getAvisByProduit(produitId);
    }

    @PostMapping
    @Operation(summary = "Soumet un avis")
    public Avis createAvis(@RequestBody Avis avis) {
        return avisService.saveAvis(avis);
    }
}
