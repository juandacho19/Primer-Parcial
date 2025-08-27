// app/index.tsx
import React, { useState, useEffect } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, View, Image, TouchableOpacity } from 'react-native';
import {
  Appbar,
  Searchbar,
  ActivityIndicator,
  Card,
  Button,
  Text,
  Badge
} from 'react-native-paper';
import { Ionicons, SimpleLineIcons, AntDesign } from '@expo/vector-icons';
import { Link } from 'expo-router';

// Datos de ejemplo
const categorias = [
  { id: '1', titulo: 'Servicios', icono: 'tool' },
  { id: '2', titulo: 'Tecnologia', icono: 'rocket1' },
  { id: '3', titulo: 'Educacion', icono: 'book' },
  { id: '4', titulo: 'Comida', icono: 'rest' },
  { id: '5', titulo: 'Moda', icono: 'shoppingcart' },
];

const representantes = [
  { id: '1', nombre: 'Juan David', descripcion: 'Estudiante de Ingenieria de telecomunicaciones', imagen: require('../assets/images/juan.jpg') },
  { id: '2', nombre: 'Aucda Sechio', descripcion: 'Sergio Alejandro', imagen: require('../assets/images/arquitecto.jpg') },
  { id: '3', nombre: 'M Giraldo', descripcion: 'Jose alzate', imagen: require('../assets/images/Leo.jpg') },
  { id: '4', nombre: 'Sergio Alzate', descripcion: 'Empresario de la gran esquina', imagen: require('../assets/images/arquitecto.jpg') },
  { id: '5', nombre: 'Juan Carlos Romaña', descripcion: 'El mejor barbero de Quibdó el mello', imagen: require('../assets/images/juanca.jpg') },
];

// Pantalla principal
export default function HomeScreen() {
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState('1');

  useEffect(() => {
    setTimeout(() => setLoading(false), 2000);
  }, []);

  if (loading) {
    return (
      <View style={styles.containerCargando}>
        <ActivityIndicator animating={true} size="large" color="#ffc107" />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.areaSegura}>
      <Appbar.Header style={styles.appbar}>
        <Appbar.Action icon={() => <Ionicons name="arrow-back" size={24} color="black" />} onPress={() => {}} />
        <Appbar.Content title="Quibdó Guía Dorada" titleStyle={styles.tituloEncabezado} />
        <Appbar.Action icon={() => <SimpleLineIcons name="user" size={24} color="black" />} onPress={() => {}} />
        <Badge style={styles.badge} size={15}>4</Badge>
      </Appbar.Header>

      <ScrollView contentContainerStyle={styles.contenedor}>
        <Searchbar
          placeholder="Buscar..."
          onChangeText={setSearchQuery}
          value={searchQuery}
          style={styles.searchbar}
          inputStyle={{ fontSize: 16 }}
        />

        {/* Sección de categorías */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.listaCategorias}>
          {categorias.map(item => (
            <TouchableOpacity key={item.id} style={styles.itemCategoria} onPress={() => setCategoriaSeleccionada(item.id)}>
              <View style={[styles.contenedorIconoCategoria, item.id === categoriaSeleccionada && styles.categoriaSeleccionada]}>
                <AntDesign name={item.icono} size={24} color={item.id === categoriaSeleccionada ? '#fff' : '#333'} />
              </View>
              <Text style={[styles.textoCategoria, item.id === categoriaSeleccionada && styles.textoCategoriaSeleccionada]}>{item.titulo}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Representantes */}
        <View style={styles.encabezadoSeccion}>
          <Text style={styles.tituloSeccion}>Representantes</Text>
          <Button mode="contained" onPress={() => {}} style={styles.botonVerMasEncabezado} labelStyle={styles.textoVerMasEncabezado}>
            Ver Más
          </Button>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.listaRepresentantes}>
          {representantes.map(item => (
            <Card key={item.id} style={styles.tarjetaRepresentante} onPress={() => {}}>
              <Image
                source={item.imagen}
                style={styles.imagenRepresentante}
                resizeMode="cover" 
              />
              <Card.Content style={styles.contenidoTarjeta}>
                <Text style={styles.nombreRepresentante}>{item.nombre}</Text>
                <Text style={styles.descripcionRepresentante} numberOfLines={2}>{item.descripcion}</Text>
              </Card.Content>
              <Card.Actions style={styles.cardActions}>
                <Button mode="contained" onPress={() => {}} style={styles.botonVerMas} labelStyle={styles.textoBotonVerMas}>
                  Ver Más
                </Button>
              </Card.Actions>
            </Card>
          ))}
        </ScrollView>

        {/* Otra sección u la parte de encontrar */}
        <View style={styles.encabezadoSeccion}>
          <Text style={styles.tituloSeccion}>Otra Sección</Text>
          <Button mode="contained" onPress={() => {}} style={styles.botonVerMasEncabezado} labelStyle={styles.textoVerMasEncabezado}>
            Ver Más
          </Button>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.listaRepresentantes}>
          {representantes.map(item => (
            <Card key={item.id} style={styles.tarjetaRepresentante} onPress={() => {}}>
              <Image
                source={item.imagen}
                style={styles.imagenRepresentante}
                resizeMode="cover"
              />
              <Card.Content style={styles.contenidoTarjeta}>
                <Text style={styles.nombreRepresentante}>{item.nombre}</Text>
                <Text style={styles.descripcionRepresentante} numberOfLines={2}>{item.descripcion}</Text>
              </Card.Content>
              <Card.Actions style={styles.cardActions}>
                <Button mode="contained" onPress={() => {}} style={styles.botonVerMas} labelStyle={styles.textoBotonVerMas}>
                  Ver Más
                </Button>
              </Card.Actions>
            </Card>
          ))}
        </ScrollView>

        
        <View style={styles.loginButtonContainer}>
          <Link href="/loguin" asChild>
            <Button mode="contained">
              Ir a Login
            </Button>
          </Link>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  areaSegura: {
    flex: 1,
    backgroundColor: '#fff',
  },
  appbar: {
    backgroundColor: '#fff',
    elevation: 0,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  containerCargando: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  tituloEncabezado: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  badge: {
    position: 'absolute',
    top: 10,
    right: 15,
    backgroundColor: 'red',
  },
  contenedor: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: '#fff',
  },
  searchbar: {
    backgroundColor: '#f0f0f0',
    borderRadius: 10,
    marginBottom: 20,
    elevation: 0,
  },
  listaCategorias: {
    marginBottom: 20,
    paddingHorizontal: 5,
  },
  itemCategoria: {
    alignItems: 'center',
    marginRight: 20,
  },
  contenedorIconoCategoria: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  categoriaSeleccionada: {
    backgroundColor: '#ffc107',
  },
  textoCategoria: {
    marginTop: 5,
    fontSize: 12,
  },
  textoCategoriaSeleccionada: {
    fontWeight: 'bold',
    color: '#ffc107',
  },
  encabezadoSeccion: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  tituloSeccion: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  botonVerMasEncabezado: {
    backgroundColor: '#ffc107',
    paddingHorizontal: 5,
    paddingVertical: 2,
    borderRadius: 20,
  },
  textoVerMasEncabezado: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 12,
  },
  listaRepresentantes: {
    marginBottom: 20,
  },
  tarjetaRepresentante: {
    width: 150,
    height: 250,
    marginRight: 15,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    backgroundColor: '#fff',
    borderRadius: 12,
    overflow: 'hidden',
  },
  imagenRepresentante: {
    width: '100%',
    height: 120, 
  },
  contenidoTarjeta: {
    flex: 1,
    justifyContent: 'space-between',
    padding: 10,
  },
  nombreRepresentante: {
    fontWeight: 'bold',
    fontSize: 14,
  },
  descripcionRepresentante: {
    fontSize: 10,
    color: '#666',
    marginTop: 4,
  },
  cardActions: {
    justifyContent: 'center',
    paddingBottom: 10,
  },
  botonVerMas: {
    backgroundColor: '#ffc107',
    paddingVertical: 2,
    borderRadius: 20,
    width: '80%',
  },
  textoBotonVerMas: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 12,
  },
  loginButtonContainer: {
    marginTop: 20,
    marginBottom: 20,
  }
});
