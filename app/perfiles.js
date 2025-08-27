import React from 'react';
import { StyleSheet, Text, View, SafeAreaView, TouchableOpacity, Image, ScrollView, Alert } from 'react-native';
import { Ionicons, MaterialIcons, Feather, AntDesign, FontAwesome } from '@expo/vector-icons';

export default function ProfileScreen({ route, navigation }) {
  // Extrae el perfil de los parámetros de la ruta
  const { perfil } = route.params;

  // Lógica para manejar el botón de "Ver Perfil Completo"
  const handleViewPortfolio = () => {
    Alert.alert('Funcionalidad', 'Esta funcionalidad aún no está implementada.');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        {/* Encabezado del perfil */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={24} color="#333" />
          </TouchableOpacity>
          <TouchableOpacity>
            <FontAwesome name="share-square-o" size={24} color="#333" />
          </TouchableOpacity>
        </View>

        {/* Sección de la imagen y nombre del perfil */}
        <View style={styles.profileSection}>
          <Image source={perfil.imagen} style={styles.profileImage} />
          <Text style={styles.profileName}>{perfil.nombre}</Text>
          <Text style={styles.profileDescription}>{perfil.descripcion}</Text>
          <TouchableOpacity style={styles.qrButton}>
            <AntDesign name="qrcode" size={24} color="#ffc107" />
          </TouchableOpacity>
        </View>

        {/* Sección de información de contacto */}
        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            <Feather name="phone" size={18} color="#666" style={styles.icon} />
            <Text style={styles.infoText}>{perfil.telefono}</Text>
          </View>
          <View style={styles.infoRow}>
            <MaterialIcons name="email" size={18} color="#666" style={styles.icon} />
            <Text style={styles.infoText}>{perfil.email}</Text>
          </View>
          <View style={styles.infoRow}>
            <Feather name="phone-call" size={18} color="#666" style={styles.icon} />
            <Text style={styles.infoText}>{perfil.contacto2}</Text>
          </View>
        </View>

        {/* Sección de experiencia */}
        <View style={styles.experienceCard}>
          <Text style={styles.sectionTitle}>Experiencia</Text>
          <Text style={styles.experienceText}>
            Presorios te aimte de fom proyectos de cosharaconde conscamolames de tue preque ue apertos ene ptesto tecia ques pribalo.
          </Text>
        </View>

        {/* Sección de portafolio */}
        <View style={styles.portfolioCard}>
          <Text style={styles.sectionTitle}>Portafolio</Text>
          <View style={styles.portfolioImagesContainer}>
            {/* Muestra las imágenes del portafolio del perfil, si existen */}
            {perfil.portafolio?.map((image, index) => (
                <Image key={index} source={image} style={styles.portfolioImage} />
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  container: {
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  profileSection: {
    alignItems: 'center',
    marginBottom: 20,
    position: 'relative',
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 3,
    borderColor: '#ffc107',
    marginBottom: 10,
  },
  profileName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  profileDescription: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginHorizontal: 40,
  },
  qrButton: {
    position: 'absolute',
    top: 0,
    right: 20,
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 8,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  infoCard: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  icon: {
    marginRight: 15,
  },
  infoText: {
    fontSize: 16,
    color: '#333',
  },
  experienceCard: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  portfolioCard: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  experienceText: {
    fontSize: 14,
    color: '#666',
  },
  portfolioImagesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
  },
  portfolioImage: {
    width: '48%',
    height: 150,
    borderRadius: 10,
    resizeMode: 'cover',
    marginBottom: 10,
  },
}); 