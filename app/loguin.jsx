import usuarios from '../data/usuarios.json';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { StyleSheet, View, Image } from 'react-native';
import {
  Text,
  TextInput,
  Button,
  Dialog,
  Portal,
  Provider as PaperProvider
} from 'react-native-paper';
import logo from '../assets/images/ms-icon-310x310.png';

const textos = {
  login: {
    titulo: 'Iniciar Sesión',
    placeholderEmail: 'Correo electrónico',
    placeholderPassword: 'Contraseña',
    botonLogin: 'Entrar',
    botonCambio: '¿No tienes cuenta? Regístrate',
    alertaTitulo: 'Inicio de Sesión Exitoso',
    alertaMensaje: 'Bienvenido',
  },
  registro: {
    titulo: 'Crear Cuenta',
    placeholderNombreCompleto: 'Nombre completo',
    placeholderEmail: 'Correo electrónico',
    placeholderPassword: 'Contraseña',
    botonRegistro: 'Registrarse',
    botonCambio: '¿Ya tienes cuenta? Inicia Sesión',
    alertaTitulo: 'Registro Exitoso',
    alertaMensaje: '¡Tu cuenta ha sido creada con éxito!',
  },
  alertaError: {
    titulo: 'Error',
    mensajeCamposVacios: 'Por favor, llena todos los campos.',
  }
};

export default function LoginScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [isLogin, setIsLogin] = useState(true);
  const [dialogVisible, setDialogVisible] = useState(false);
  const [dialogTitle, setDialogTitle] = useState('');
  const [dialogMessage, setDialogMessage] = useState('');

  const handleAction = () => {
    if (isLogin) {
      if (!email || !password) {
        setDialogTitle(textos.alertaError.titulo);
        setDialogMessage(textos.alertaError.mensajeCamposVacios);
        setDialogVisible(true);
        return;
      }

      //  validación de usuario desde el JSOON
      const user = usuarios.find(
        (u) => u.email === email && u.password === password
      );

      if (user) {
        setDialogTitle(textos.login.alertaTitulo);
        setDialogMessage(`${textos.login.alertaMensaje}, ${user.nombre}!`);
        setDialogVisible(true);
        // Aqui lo redirijo al dashboard
        router.push('/');
      } else {
        setDialogTitle("Error");
        setDialogMessage("Credenciales incorrectas.");
        setDialogVisible(true);
      }
    } else {
      if (!fullName || !email || !password) {
        setDialogTitle(textos.alertaError.titulo);
        setDialogMessage(textos.alertaError.mensajeCamposVacios);
        setDialogVisible(true);
        return;
      }
      setDialogTitle(textos.registro.alertaTitulo);
      setDialogMessage(textos.registro.alertaMensaje);
      setDialogVisible(true);
    }
  };

  const currentText = isLogin ? textos.login : textos.registro;

  return (
    <PaperProvider>
      <View style={styles.container}>
        <Image source={logo} style={styles.logo} />
        <Text style={styles.title}>{currentText.titulo}</Text>

        {!isLogin && (
          <TextInput
            style={styles.input}
            mode="outlined"
            label={currentText.placeholderNombreCompleto}
            value={fullName}
            onChangeText={setFullName}
          />
        )}

        <TextInput
          style={styles.input}
          mode="outlined"
          label={currentText.placeholderEmail}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
        />

        <TextInput
          style={styles.input}
          mode="outlined"
          label={currentText.placeholderPassword}
          value={password}
          onChangeText={setPassword}
          secureTextEntry={true}
        />

        <Button mode="contained" onPress={handleAction} style={styles.actionButton}>
          {isLogin ? currentText.botonLogin : currentText.botonRegistro}
        </Button>

        <Button mode="text" onPress={() => setIsLogin(!isLogin)} style={styles.toggleButton}>
          {currentText.botonCambio}
        </Button>

        <Portal>
          <Dialog visible={dialogVisible} onDismiss={() => setDialogVisible(false)}>
            <Dialog.Title>{dialogTitle}</Dialog.Title>
            <Dialog.Content>
              <Text>{dialogMessage}</Text>
            </Dialog.Content>
            <Dialog.Actions>
              <Button onPress={() => setDialogVisible(false)}>OK</Button>
            </Dialog.Actions>
          </Dialog>
        </Portal>
      </View>
    </PaperProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  logo: {
    width: 150,
    height: 150,
    marginBottom: 20,
    resizeMode: 'contain',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
    color: '#333',
  },
  input: {
    width: '100%',
    marginBottom: 16,
  },
  actionButton: {
    width: '100%',
    paddingVertical: 8,
    borderRadius: 10,
    marginBottom: 10,
  },
  toggleButton: {
    marginTop: 10,
  },
});
