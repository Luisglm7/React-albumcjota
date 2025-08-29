import React from 'react';
import { StyleSheet, View, Text, ScrollView, Image, TouchableOpacity, Linking } from 'react-native';
import catalogoData from '../catalogo.json';

type Item = {
  id: number;
  titulo: string;
  subtitulo: string;
  ano: number;
  link: string; // link da música (YouTube, Spotify etc.)
};

export default function CatalogoScreen() {
  const catalogo: Item[] = catalogoData;
  const artista = 'Cjota';
  const album = 'O Menino do Cabelo Rosa';

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={{ paddingBottom: 24 }}>
        <View style={styles.header}>
          <Image
            source={require('../assets/album.jpg')}
            style={styles.headerImage}
            resizeMode="cover"
          />
          <View style={styles.headerTextContainer}>
            <Text style={styles.artistName}>{artista}</Text>
            <Text style={styles.albumName}>{album}</Text>
          </View>
        </View>

        <View style={styles.sectionMusic}>
          <Text style={styles.sectionTitle}>Músicas</Text>
          {catalogo.map((item) => (
            <View key={item.id} style={styles.card}>
              {/* Informações da música */}
              <View style={styles.cardInfo}>
                <Text style={styles.cardTitle}>{item.titulo}</Text>
                <Text style={styles.cardSubtitle}>{item.subtitulo}</Text>
                <Text style={styles.cardYear}>{item.ano}</Text>
              </View>

              {/* Botão de reprodução */}
              <TouchableOpacity
                style={styles.linkButton}
                onPress={() => Linking.openURL(item.link)}
              >
                <Text style={styles.linkButtonText}>Reproduzir</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffe6f2',
    paddingTop: 48,
    paddingHorizontal: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 12,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 5,
    elevation: 2,
  },
  headerImage: {
    width: 70,
    height: 70,
    borderRadius: 12,
    marginRight: 16,
  },
  headerTextContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  artistName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#b30059',
    marginBottom: 4,
  },
  albumName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#d63384',
  },
  linkButton: {
    backgroundColor: '#ff66b2',
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 8,
  },
  linkButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  sectionMusic: { flex: 1 },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 8,
    color: '#b30059',
  },
  list: { paddingBottom: 24 },
  card: {
    flexDirection: 'row', // informações + botão lado a lado
    justifyContent: 'space-between', // espaço entre texto e botão
    alignItems: 'flex-start', // alinha o botão ao topo
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#f5c2e7',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 5,
    elevation: 2,
  },
  cardInfo: {
    flex: 1,
  },
  cardTitle: { fontSize: 16, fontWeight: '600', color: '#d63384' },
  cardSubtitle: { fontSize: 13, color: '#555', marginTop: 2 },
  cardYear: { fontSize: 12, color: '#777', marginTop: 4 },
});
