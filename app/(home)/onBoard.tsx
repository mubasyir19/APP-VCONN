import { Image } from 'expo-image';
import { Link, router } from 'expo-router';
import { LockKeyhole, RadioTower, ShieldCheck } from 'lucide-react-native';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function OnBoardingScreen() {
  return (
    <SafeAreaView edges={['top', 'bottom']} className='flex-1 bg-[#102220]'>
      <ScrollView
        // className='bg-[#102220]'
        contentContainerStyle={{ paddingBottom: 20 }}
        showsVerticalScrollIndicator={false}
      >
        <View className='w-full py-3 flex-row items-center justify-center gap-3'>
          <Image
            source={require('../../assets/images/logo-vconn.png')}
            style={{ width: 24, height: 24 }}
            contentFit='contain'
          />
          <Text className='text-white font-bold text-xl'>Virtual Connect</Text>
        </View>
        <View className='px-6'>
          <View className='py-12 items-center w-full'>
            <Image
              source={require('../../assets/images/globe.png')}
              style={{ width: 260, height: 260 }}
              className=''
              contentFit='contain'
            />
          </View>
          <View className='px-6 pb-12'>
            <Text className='font-extrabold text-white text-4xl text-center leading-[45px]'>
              Connect Securely with anyone, anywhere.
            </Text>
            <Text className='mt-4 text-neutral text-center text-lg'>
              Experience the next generation of private communication through a sophisticated botanical-inspired
              interface.
            </Text>
          </View>
          <View className='flex flex-col gap-4'>
            <View id='point-card' className='border border-primary/10 rounded-2xl p-6'>
              <View className='bg-[#0B3D37] rounded-xl px-4 py-3.5 size-12 flex items-center justify-center'>
                <LockKeyhole color='#8ED6C9' size={20} />
              </View>
              <View className='mt-4'>
                <Text className='text-base font-bold text-white'>End-to-end encryption</Text>
                <Text className='mt-1 text-neutral text-sm'>
                  Your messages and calls stay between you and the recipient.
                </Text>
              </View>
            </View>
            <View id='point-card' className='border border-primary/10 rounded-2xl p-6'>
              <View className='bg-[#0B3D37] rounded-xl px-4 py-3.5 size-12 flex items-center justify-center'>
                <RadioTower color='#8ED6C9' size={20} />
              </View>
              <View className='mt-4'>
                <Text className='text-base font-bold text-white'>High-quality voice & video</Text>
                <Text className='mt-1 text-neutral text-sm'>
                  Crystal clear communication even on lower bandwith networks.
                </Text>
              </View>
            </View>
            <View id='point-card' className='border border-primary/10 rounded-2xl p-6'>
              <View className='bg-[#0B3D37] rounded-xl px-4 py-3.5 size-12 flex items-center justify-center'>
                <ShieldCheck color='#8ED6C9' size={20} />
              </View>
              <View className='mt-4'>
                <Text className='text-base font-bold text-white'>Simple & Reliable</Text>
                <Text className='mt-1 text-neutral text-sm'>
                  Focused on what matters most, connecting you to your world.
                </Text>
              </View>
            </View>
          </View>
          <View className='mt-16 flex flex-col gap-4'>
            <Pressable onPress={() => router.push('/phoneAuth')} className='bg-[#25D366] w-full py-4 rounded-full'>
              <Text className='text-black font-extrabold text-base text-center'>Get Started</Text>
            </Pressable>
            <Link
              href='/#'
              className='text-center text-green-600 border border-primary/10 rounded-full py-4 font-extrabold text-base'
            >
              Log In
            </Link>
          </View>
        </View>
        <View className='mt-12 py-8 px-6'>
          <Text className='text-center text-neutral text-xs font-medium'>Privacy First • V-Connect 2026</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({});
