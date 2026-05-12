import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, FlatList, TouchableOpacity, ActivityIndicator, ScrollView } from 'react-native';

// Remplacez par votre IP locale si vous testez sur un appareil physique
const API_BASE_URL = 'http://10.0.2.2:8090'; // 10.0.2.2 est l'alias localhost pour l'émulateur Android

export default function App() {
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [produits, setProduits] = useState([]);
  const [selectedProduit, setSelectedProduit] = useState(null);
  const [avis, setAvis] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/categories`);
      const data = await response.json();
      setCategories(data);
    } catch (error) {
      console.error("Erreur categories:", error);
    }
  };

  const fetchProduits = async (catId) => {
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/api/produits?categorieId=${catId}`);
      const data = await response.json();
      setProduits(data);
      setSelectedCategory(catId);
      setSelectedProduit(null);
      setAvis([]);
    } catch (error) {
      console.error("Erreur produits:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchAvis = async (produit) => {
    setLoading(true);
    setSelectedProduit(produit);
    try {
      const response = await fetch(`${API_BASE_URL}/api/avis/${produit.id}`);
      const data = await response.json();
      setAvis(data);
    } catch (error) {
      console.error("Erreur avis:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Ma Boutique Mobile</Text>

      {/* Liste des Catégories */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Catégories</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {categories.map(cat => (
            <TouchableOpacity 
              key={cat.id} 
              style={[styles.chip, selectedCategory === cat.id && styles.selectedChip]}
              onPress={() => fetchProduits(cat.id)}
            >
              <Text style={selectedCategory === cat.id ? styles.whiteText : styles.blackText}>{cat.nom}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Liste des Produits */}
      {selectedCategory && (
        <View style={styles.flex1}>
          <Text style={styles.sectionTitle}>Produits</Text>
          {loading && <ActivityIndicator size="large" color="#0000ff" />}
          <FlatList
            data={produits}
            keyExtractor={item => item.id.toString()}
            renderItem={({ item }) => (
              <TouchableOpacity style={styles.productCard} onPress={() => fetchAvis(item)}>
                <Text style={styles.productName}>{item.nom}</Text>
                <Text style={styles.productPrice}>{item.prix} €</Text>
              </TouchableOpacity>
            )}
          />
        </View>
      )}

      {/* Détails et Avis */}
      {selectedProduit && (
        <View style={styles.detailsContainer}>
          <Text style={styles.sectionTitle}>Avis pour {selectedProduit.nom}</Text>
          {avis.length === 0 ? (
            <Text>Aucun avis pour le moment.</Text>
          ) : (
            <FlatList
              data={avis}
              keyExtractor={item => item.id.toString()}
              renderItem={({ item }) => (
                <View style={styles.avisCard}>
                  <Text style={styles.auteur}>{item.auteur} - {item.note}/5</Text>
                  <Text>{item.commentaire}</Text>
                </View>
              )}
            />
          )}
          <TouchableOpacity style={styles.closeButton} onPress={() => setSelectedProduit(null)}>
            <Text style={styles.whiteText}>Fermer</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', paddingTop: 50, paddingHorizontal: 15 },
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  section: { marginBottom: 20 },
  sectionTitle: { fontSize: 18, fontWeight: '600', marginBottom: 10 },
  chip: { padding: 10, backgroundColor: '#ddd', borderRadius: 20, marginRight: 10 },
  selectedChip: { backgroundColor: '#007bff' },
  blackText: { color: '#000' },
  whiteText: { color: '#fff' },
  flex1: { flex: 1 },
  productCard: { backgroundColor: '#fff', padding: 15, borderRadius: 10, marginBottom: 10, elevation: 3 },
  productName: { fontSize: 16, fontWeight: 'bold' },
  productPrice: { color: '#28a745' },
  detailsContainer: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: '#fff', padding: 20, borderTopLeftRadius: 20, borderTopRightRadius: 20, height: '60%', elevation: 10 },
  avisCard: { borderBottomWidth: 1, borderBottomColor: '#eee', paddingVertical: 10 },
  auteur: { fontWeight: 'bold', marginBottom: 5 },
  closeButton: { backgroundColor: '#dc3545', padding: 10, borderRadius: 5, marginTop: 10, alignItems: 'center' }
});
