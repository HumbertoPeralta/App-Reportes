import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
  Alert,
} from 'react-native';
import * as Location from 'expo-location';
import { CameraView, useCameraPermissions } from 'expo-camera';

export default function NewReportScreen({ navigation, addReport }) {
  const [location, setLocation] = useState(null);
  const [description, setDescription] = useState('');
  const [image, setImage] = useState(null);
  const [showCamera, setShowCamera] = useState(false);
  const [facing, setFacing] = useState('back');
  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef(null);

  const handleGetLocation = async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permiso denegado', 'No se puede acceder a la ubicación.');
      return;
    }
    const loc = await Location.getCurrentPositionAsync({});
    setLocation({
      latitude: loc.coords.latitude,
      longitude: loc.coords.longitude,
    });
  };

  const handleTakePicture = async () => {
    if (cameraRef.current) {
      const photo = await cameraRef.current.takePictureAsync();
      setImage(photo.uri);
      setShowCamera(false);
    }
  };

  const toggleCamera = () => {
    setFacing((prev) => (prev === 'back' ? 'front' : 'back'));
  };

  const handleSendReport = () => {
    if (!location || !image || !description.trim()) {
      Alert.alert('Error', 'Por favor completa todos los campos');
      return;
    }
    const newReport = {
      image,
      location,
      description,
      date: new Date().toLocaleString(),
    };
    addReport(newReport);
    navigation.navigate('Feed');
  };

  if (!permission) {
    return <View />;
  }

  if (!permission.granted && !showCamera) {
    return (
      <View style={styles.container}>
        <Text style={styles.message}>
          Necesitamos permiso para acceder a la cámara.
        </Text>
        <TouchableOpacity style={styles.buttonBlue} onPress={requestPermission}>
          <Text style={styles.buttonText}>Conceder permiso</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (showCamera) {
    return (
      <View style={{ flex: 1 }}>
        <CameraView style={styles.camera} facing={facing} ref={cameraRef} />
        <View style={styles.cameraButtons}>
          <TouchableOpacity style={styles.button} onPress={toggleCamera}>
            <Text style={styles.text}>↺ Cambiar</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={handleTakePicture}>
            <Text style={styles.text}>📸 Capturar</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={() => setShowCamera(false)}>
            <Text style={styles.text}>✖ Cerrar</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.label}>📍 Ubicación</Text>
      <TouchableOpacity style={styles.buttonBlue} onPress={handleGetLocation}>
        <Text style={styles.buttonText}>Activar ubicación</Text>
      </TouchableOpacity>

      {location && (
        <Text style={styles.locationText}>
          Lat: {location.latitude.toFixed(4)}, Lon: {location.longitude.toFixed(4)}
        </Text>
      )}

      <Text style={styles.label}>📸 Imagen</Text>
      <TouchableOpacity
        style={styles.imagePicker}
        onPress={() => setShowCamera(true)}
      >
        {image ? (
          <Image source={{ uri: image }} style={styles.imagePreview} />
        ) : (
          <Text>Toca para agregar imagen</Text>
        )}
      </TouchableOpacity>

      <Text style={styles.label}>📝 Descripción</Text>
      <TextInput
        style={styles.input}
        placeholder="Describe el problema..."
        multiline
        value={description}
        onChangeText={setDescription}
      />

      <TouchableOpacity style={styles.buttonGreen} onPress={handleSendReport}>
        <Text style={styles.buttonText}>Enviar Reporte</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  label: { fontWeight: 'bold', fontSize: 18, marginVertical: 8 },
  buttonBlue: {
    backgroundColor: '#007bff',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonGreen: {
    backgroundColor: '#28a745',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 15,
  },
  buttonText: { color: '#fff', fontWeight: 'bold' },
  imagePicker: {
    height: 180,
    borderWidth: 1,
    borderColor: '#ccc',
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 10,
    borderRadius: 10,
  },
  imagePreview: { width: '100%', height: '100%', borderRadius: 10 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    padding: 10,
    height: 100,
    textAlignVertical: 'top',
  },
  locationText: { fontStyle: 'italic', color: '#555', marginTop: 4 },

  camera: { flex: 1 },
  cameraButtons: {
    position: 'absolute',
    bottom: 40,
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-around',
  },
  button: {
    backgroundColor: 'rgba(0,0,0,0.5)',
    padding: 10,
    borderRadius: 10,
  },
  text: { color: 'white', fontSize: 16 },
  message: { textAlign: 'center', marginVertical: 20 },
});
