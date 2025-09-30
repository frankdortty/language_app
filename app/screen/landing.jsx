import {
  StyleSheet,
  Text,
  View,
  Animated,
  Easing,
  Dimensions,
  Platform,
  TouchableOpacity,
} from 'react-native';
import { useRef, useEffect } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';

const { width } = Dimensions.get('window');

// Constants
const ANIM_DURATION = 1500;
const FLOAT_DURATION = 2000;
const FLOAT_DISTANCE = -10;

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

const Landing = () => {
  const opacity = useRef(new Animated.Value(1)).current;
  const scale = useRef(new Animated.Value(1)).current;
  const translateY = useRef(new Animated.Value(0)).current;
  const textOpacity = useRef(new Animated.Value(0)).current;

  // ✅ Start from 1 instead of 0
  const buttonScale = useRef(new Animated.Value(1)).current;

  const pulseAnimRef = useRef(null);
  const floatAnimRef = useRef(null);

  const navigation = useNavigation();

  useEffect(() => {
    // Pulse Animation
    pulseAnimRef.current = Animated.loop(
      Animated.sequence([
        Animated.parallel([
          Animated.timing(opacity, {
            toValue: 0.8,
            duration: ANIM_DURATION,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
          Animated.timing(scale, {
            toValue: 1.05,
            duration: ANIM_DURATION,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
        ]),
        Animated.parallel([
          Animated.timing(opacity, {
            toValue: 1,
            duration: ANIM_DURATION,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
          Animated.timing(scale, {
            toValue: 1,
            duration: ANIM_DURATION,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
        ]),
      ])
    );

    // Floating Animation
    floatAnimRef.current = Animated.loop(
      Animated.sequence([
        Animated.timing(translateY, {
          toValue: FLOAT_DISTANCE,
          duration: FLOAT_DURATION,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(translateY, {
          toValue: 0,
          duration: FLOAT_DURATION,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    );

    pulseAnimRef.current.start();
    floatAnimRef.current.start();

    // Fade in text
    Animated.timing(textOpacity, {
      toValue: 1,
      duration: 2000,
      delay: 500,
      useNativeDriver: true,
    }).start();

    // Animate button appearance
    Animated.spring(buttonScale, {
      toValue: 1,
      friction: 6,
      tension: 100,
      useNativeDriver: true,
    }).start();

    return () => {
      pulseAnimRef.current?.stop();
      floatAnimRef.current?.stop();
    };
  }, [opacity, scale, translateY, textOpacity, buttonScale]);

  const handleLoginPress = () => {
    Animated.sequence([
      Animated.spring(buttonScale, {
        toValue: 0.95,
        friction: 4,
        tension: 160,
        useNativeDriver: true,
      }),
      Animated.spring(buttonScale, {
        toValue: 1,
        friction: 5,
        tension: 100,
        useNativeDriver: true,
      }),
    ]).start(() => {
      navigation.navigate('Login');
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <Animated.Image
        source={require('../../assets/logo.png')}
        accessibilityLabel="App logo"
        style={[
          styles.logo,
          {
            opacity,
            transform: [{ scale }, { translateY }],
          },
        ]}
        resizeMode="contain"
      />

      <Animated.View style={[styles.textContainer, { opacity: textOpacity }]}>
        <Text style={styles.title}>Speak confidently</Text>
        <Text style={styles.subtitle}>Learn naturally</Text>
      </Animated.View>

      <AnimatedTouchable
        style={[styles.loginButton, { transform: [{ scale: buttonScale }] }]}
        onPress={handleLoginPress}
        activeOpacity={0.8}
      >
        <Text style={styles.loginButtonText}>No Dull Moments</Text>
      </AnimatedTouchable>

      {/* Decorative elements with pointerEvents disabled */}
      <View style={styles.circle1} pointerEvents="none" />
      <View style={styles.circle2} pointerEvents="none" />
      <View style={styles.circle3} pointerEvents="none" />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#6262A0',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    overflow: 'hidden',
    position: 'relative',
  },
  logo: {
    width: Math.min(width * 0.8, 350),
    height: Math.min(width * 0.8, 350),
    marginBottom: 30,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  textContainer: {
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: 'white',
    textAlign: 'center',
    letterSpacing: 0.8,
    textShadowColor: 'rgba(0,0,0,0.2)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
    fontFamily: Platform.select({
      ios: 'Courier',
      android: 'monospace',
    }),
  },
  subtitle: {
    fontSize: 22,
    fontWeight: '600',
    color: 'rgba(255,255,255,0.95)',
    textAlign: 'center',
    lineHeight: 30,
    letterSpacing: 0.5,
    fontFamily: Platform.select({
      ios: 'Courier',
      android: 'monospace',
    }),
  },
  loginButton: {
    marginTop: 36,
    backgroundColor: '#342655FF',
    paddingVertical: 12,
    paddingHorizontal: 36,
    borderRadius: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  loginButtonText: {
    color: '#FFFFFFFF',
    fontWeight: '700',
    fontSize: 18,
    letterSpacing: 1,
    textAlign: 'center',
  },
  circle1: {
    position: 'absolute',
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: 'rgba(255,255,255,0.05)',
    top: -100,
    left: -100,
  },
  circle2: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: 'rgba(255,255,255,0.03)',
    bottom: -50,
    right: -50,
  },
  circle3: {
    position: 'absolute',
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: 'rgba(255,255,255,0.02)',
    top: '30%',
    right: -50,
  },
});

export default Landing;
