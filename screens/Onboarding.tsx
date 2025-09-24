import { View, Text, StyleSheet, TouchableOpacity, Dimensions, ScrollView } from 'react-native';
import React, { useRef, useState } from 'react';
import { Image } from 'expo-image';
import { useNavigation } from '@react-navigation/native';

const { width, height } = Dimensions.get("window");

const onboardingScreens = [
  {
    image: require('/home/meet/SIH/assets/panda1.png'),
    title: 'AI-Powered Itinerary Creator',
    subtitle: 'Go beyond generic guides. Get a unique, day-by-day plan based on what you truly love to do.',
  },
  {
    image: require('/home/meet/SIH/assets/panda2.png'),
    title: 'Discover Hidden Gems',
    subtitle: 'Find unique spots and local favorites that you won\'t find in a typical guidebook.',
  }
];

export default function Onboarding() {
  const navigation = useNavigation();
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollViewRef = useRef<ScrollView>(null);

  const handleNextPress = () => {
    const nextIndex = activeIndex + 1;
    if (nextIndex < onboardingScreens.length) {
      scrollViewRef.current?.scrollTo({ x: width * nextIndex, animated: true });
      setActiveIndex(nextIndex);
    } else {
      // @ts-ignore
      navigation.navigate('Onboarded');
    }
  };

  const handleMomentumScrollEnd = (event: any) => {
    const index = Math.round(event.nativeEvent.contentOffset.x / width);
    setActiveIndex(index);
  };

  return (
    <View style={styles.container}>
      <ScrollView
        ref={scrollViewRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleMomentumScrollEnd}
        style={{ width, height }}
      >
        {onboardingScreens.map((screen, index) => (
          <View key={index} style={{ width, height }}>
            <View style={styles.imageContainer}>
              <Image
                source={screen.image}
                style={styles.image}
                contentFit="cover"
                transition={500}
              />
            </View>
            <View style={styles.contentContainer}>
              <Text style={styles.title}>{screen.title}</Text>
              <Text style={styles.subtitle}>{screen.subtitle}</Text>
            </View>
          </View>
        ))}
      </ScrollView>

      <View style={styles.bottomBar}>
        <View style={styles.dotsContainer}>
            {onboardingScreens.map((_, index) => (
                <View 
                    key={index} 
                    style={[
                        styles.dot, 
                        { backgroundColor: activeIndex === index ? '#111827' : '#D1D5DB' }
                    ]} 
                />
            ))}
        </View>

        <TouchableOpacity style={styles.button} onPress={handleNextPress}>
          <Text style={styles.buttonText}>
            {activeIndex === onboardingScreens.length - 1 ? "Let's Start!" : "Next"}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3E8FF',
  },
  imageContainer: {
    height: height * 0.60,
    width: width,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  contentContainer: {
    height: height * 0.40,
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingHorizontal: 25,
    paddingTop: 70, // Increased padding to make space for the dots
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1F2937',
    textAlign: 'center',
    marginBottom: 15,
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
    marginBottom: 30,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: height * 0.40,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingHorizontal: 25,
  },
  button: {
    backgroundColor: '#111827',
    paddingVertical: 18,
    width: '100%',
    borderRadius: 999,
    alignItems: 'center',
    marginBottom: 40,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
  },
  dotsContainer: {
    flexDirection: 'row',
    position: 'absolute',
    top: 35, // Positioned dots near the top of the content area
    alignSelf: 'center',
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginHorizontal: 4,
  },
});

