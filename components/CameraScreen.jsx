// components/CameraScreen.jsx
import { useRef, useState } from 'react';
import { Button, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Camera, useCameraDevice, useCameraPermission } from 'react-native-vision-camera';

export default function CameraScreen() {
  const { hasPermission, requestPermission } = useCameraPermission();
  const device = useCameraDevice('back');
  const camera = useRef(null);
  const [photoPath, setPhotoPath] = useState(null);

  // Demander la permission si nécessaire
  if (!hasPermission) {
    return (
      <View style={styles.container}>
        <Text style={styles.text}>L'application a besoin de la caméra</Text>
        <Button title="Donner l'accès" onPress={requestPermission} />
      </View>
    );
  }

  // Vérifier que l'appareil photo est disponible
  if (!device) {
    return (
      <View style={styles.container}>
        <Text style={styles.text}>Aucun appareil photo trouvé</Text>
      </View>
    );
  }

  // Fonction pour prendre une photo
  const takePhoto = async () => {
    if (camera.current) {
      try {
        const photo = await camera.current.takePhoto({
          qualityPrioritization: 'quality',
          flash: 'off',
        });
        setPhotoPath(photo.path);
        console.log('Photo prise :', photo.path);
      } catch (error) {
        console.error('Erreur photo :', error);
      }
    }
  };

  return (
    <View style={styles.container}>
      <Camera
        ref={camera}
        style={StyleSheet.absoluteFill}
        device={device}
        isActive={true}
        photo={true}
      />
      
      {/* Bouton pour prendre la photo */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.captureButton} onPress={takePhoto}>
          <View style={styles.innerButton} />
        </TouchableOpacity>
      </View>
      
      {/* Affichage du chemin de la photo (debug) */}
      {photoPath && (
        <View style={styles.infoContainer}>
          <Text style={styles.text}>Photo sauvegardée : {photoPath}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonContainer: {
    position: 'absolute',
    bottom: 30,
    alignSelf: 'center',
  },
  captureButton: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: 'rgba(255,255,255,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  innerButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'white',
    borderWidth: 2,
    borderColor: '#333',
  },
  text: {
    color: 'white',
    fontSize: 16,
    textAlign: 'center',
  },
  infoContainer: {
    position: 'absolute',
    bottom: 120,
    backgroundColor: 'rgba(0,0,0,0.7)',
    padding: 10,
    borderRadius: 8,
  },
});