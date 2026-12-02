
import { useUser } from '@clerk/expo';
import { UserButton } from '@clerk/expo/native-components';
import { useRouter } from 'expo-router';
import { Button, StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  const { user } = useUser();
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Home</Text>

        <View style={styles.userButton}>
          <UserButton />
        </View>
      </View>

      <Text style={styles.welcome}>
        Welcome, {user?.firstName || 'User'}!
      </Text>

      <Button
        title="My Profile"
        onPress={() => router.push('/profile')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  header: {
    position: 'absolute',
    top: 60,
    left: 20,
    right: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  userButton: {
    width: 45,
    height: 45,
  },
  welcome: {
    fontSize: 22,
    marginBottom: 20,
    textAlign: 'center',
  },
});
