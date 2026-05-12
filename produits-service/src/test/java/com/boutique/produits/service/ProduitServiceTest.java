package com.boutique.produits.service;

import com.boutique.produits.entity.Produit;
import com.boutique.produits.repository.ProduitRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Arrays;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class ProduitServiceTest {

    @Mock
    private ProduitRepository produitRepository;

    @InjectMocks
    private ProduitService produitService;

    @Test
    void testGetProduits() {
        Produit p1 = Produit.builder().id(1L).nom("P1").build();
        Produit p2 = Produit.builder().id(2L).nom("P2").build();
        
        when(produitRepository.findAll()).thenReturn(Arrays.asList(p1, p2));
        
        List<Produit> results = produitService.getProduits(null);
        
        assertEquals(2, results.size());
        verify(produitRepository, times(1)).findAll();
    }

    @Test
    void testGetProduitById() {
        Produit p1 = Produit.builder().id(1L).nom("P1").build();
        when(produitRepository.findById(1L)).thenReturn(Optional.of(p1));
        
        Produit result = produitService.getProduitById(1L);
        
        assertNotNull(result);
        assertEquals("P1", result.getNom());
    }
}
