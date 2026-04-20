import { StyleSheet, View, Image } from 'react-native';
import { useEffect } from 'react';

export function Splash({ navigation }: any) {

  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace("Onboard");
    }, 1000); // 5 giây

    return () => clearTimeout(timer); // tránh leak
  }, []);

  return (
    <View style={styles.container}>
      <Image
        source={require('../../assets/anh2.png')}
        style={styles.logo}
        resizeMode="contain"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#5DAA7B',
    justifyContent: 'center',
    alignItems: 'center',
  },

  logo: {
    width: 270,
    height: 70,
  },
});