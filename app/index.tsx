import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { ShieldCheck } from 'lucide-react-native';
import React, { useEffect } from 'react';
import { Text, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withDelay, withTiming } from 'react-native-reanimated';
import '../global.css';

export default function SplashScreen() {
  const router = useRouter();

  // animation state
  const opacity = useSharedValue(0);
  const scale = useSharedValue(0.8);
  const textOpacity = useSharedValue(0);

  useEffect(() => {
    // animate logo
    opacity.value = withTiming(1, { duration: 800 });
    scale.value = withTiming(1, { duration: 800 });

    // animate text (delay)
    textOpacity.value = withDelay(500, withTiming(1, { duration: 600 }));

    // redirect
    setTimeout(() => {
      router.replace('/onBoard');
    }, 2500);
  }, [router, opacity, scale, textOpacity]);

  const logoStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ scale: scale.value }],
  }));

  const textStyle = useAnimatedStyle(() => ({
    opacity: textOpacity.value,
  }));

  return (
    <View className='bg-[#102220] h-screen flex-1 items-center justify-center relative'>
      <Animated.View style={logoStyle} className='items-center'>
        <Image
          source={require('../assets/images/logo-vconn.png')}
          style={{ width: 120, height: 120 }}
          contentFit='contain'
        />
      </Animated.View>
      <Animated.View style={textStyle}>
        <Text className='mt-8 text-white text-4xl text-center font-extrabold'>V-Connect</Text>

        <View className='mt-2 w-12 bg-primary h-1.5 mx-auto rounded-full'></View>

        <Text className='mt-4 text-lg text-center text-neutral'>The Deep Echo of Connection</Text>
      </Animated.View>
      <View className='absolute bottom-12 left-1/2 -translate-x-1/2'>
        <View className='py-2.5 px-6 bg-white/5 flex-row items-center gap-3 justify-center rounded-full'>
          <ShieldCheck color='#075F55' size={20} />
          <Text className='text-neutral uppercase text-sm'>Secured With End-To-End Encryption</Text>
        </View>
        <Text className='mt-12 text-xs text-center uppercase font-extrabold text-neutral'>A Nocture Experience</Text>
      </View>
    </View>
  );
}
