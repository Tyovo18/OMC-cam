import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Card from '../../components/Card';
import { useTheme } from '../../context/ThemeContext';

export default function HomeScreen() {
  const { colors, toggleTheme } = useTheme();
  const router = useRouter(); 

  const features = [
    { id: 1, title: 'React Native', icon: 'logo-react', description: 'Développement mobile natif' },
    { id: 2, title: 'Expo', icon: 'phone-portrait', description: 'Déploiement facile' },
    { id: 3, title: 'Bun', icon: 'flash', description: 'Performances optimisées' },
    { id: 4, title: 'TypeScript', icon: 'code-slash', description: 'Code typé sécurisé' },
  ];

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>
          Bienvenue sur mon App 🚀
        </Text>
        <TouchableOpacity onPress={toggleTheme} style={styles.themeButton}>
          <Ionicons 
            name={colors.background === '#ffffff' ? 'moon' : 'sunny'} 
            size={24} 
            color={colors.text} 
          />
        </TouchableOpacity>
      </View>

      {/* Nouveau bouton pour accéder à la caméra */}
      <View style={styles.cameraButtonContainer}>
        <TouchableOpacity 
          style={[styles.cameraButton, { backgroundColor: colors.primary }]} 
          onPress={() => router.push('/camera')}
        >
          <Ionicons name="camera" size={24} color="#fff" />
          <Text style={styles.cameraButtonText}>Ouvrir la caméra</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.featuresContainer}>
        {features.map((feature) => (
          <Card key={feature.id} feature={feature} />
        ))}
      </View>

      <View style={styles.statsContainer}>
        <View style={[styles.statCard, { backgroundColor: colors.card }]}>
          <Ionicons name="people" size={32} color={colors.primary} />
          <Text style={[styles.statNumber, { color: colors.text }]}>1.2k+</Text>
          <Text style={[styles.statLabel, { color: colors.text }]}>Utilisateurs</Text>
        </View>
        <View style={[styles.statCard, { backgroundColor: colors.card }]}>
          <Ionicons name="star" size={32} color={colors.primary} />
          <Text style={[styles.statNumber, { color: colors.text }]}>4.8</Text>
          <Text style={[styles.statLabel, { color: colors.text }]}>Note moyenne</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  themeButton: {
    padding: 8,
  },
  cameraButtonContainer: {
    paddingHorizontal: 20,
    marginBottom: 10,
  },
  cameraButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 15,
    borderRadius: 12,
    gap: 10,
  },
  cameraButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  featuresContainer: {
    padding: 20,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 20,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    padding: 20,
    margin: 8,
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  statNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 8,
  },
  statLabel: {
    fontSize: 14,
    marginTop: 4,
  },
});