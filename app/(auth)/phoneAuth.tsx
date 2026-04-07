import { Image } from 'expo-image';
import { Link, useRouter } from 'expo-router';
import { ArrowLeft, ArrowRight, Flag, Lock } from 'lucide-react-native';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function PhoneAuth() {
  const router = useRouter();
  return (
    <SafeAreaView edges={['top', 'bottom']} className='flex-1 bg-[#102220]'>
      <ScrollView contentContainerStyle={{ paddingBottom: 20 }} showsVerticalScrollIndicator={false}>
        <View className='w-full px-6 py-3 flex-row items-center justify-between'>
          <Pressable onPress={() => router.back()}>
            <ArrowLeft color='#ffffff' size={24} />
          </Pressable>
          <View className='flex-row items-center justify-center gap-3'>
            <Image
              source={require('../../assets/images/logo-vconn.png')}
              style={{ width: 24, height: 24 }}
              contentFit='contain'
            />
            <Text className='text-white font-bold text-xl'>Virtual Connect</Text>
          </View>
          <View></View>
        </View>
        <View className='px-6'>
          <View className='py-8'>
            <View className='bg-primary/20 mx-auto rounded-full size-28 flex items-center justify-center'>
              <Lock color='#8ED6C9' size={60} />
            </View>
          </View>
          <View>
            <Text className='text-white font-bold text-3xl text-center'>Enter your number</Text>
            <Text className='mt-3 text-neutral text-base text-center'>
              Virtual Connect will send an SMS message to verify your phone number. Carrier retes my apply.
            </Text>
          </View>
          <View className='mt-8 w-3/4 mx-auto flex-row justify-center items-stretch gap-3'>
            <View className='flex gap-y-1.5'>
              <Text className='text-sm font-medium text-primary'>Code</Text>
              <View className='flex-1 flex-row items-center gap-3 bg-primary/5 border border-primary/30 rounded-xl px-4'>
                <Flag color='#075F55' size={14} />
                <TextInput
                  className='text-white text-base w-10 h-full'
                  placeholder='+62'
                  placeholderTextColor='#6B7280'
                />
              </View>
            </View>
            <View className='flex-1 flex-col gap-y-1.5'>
              <Text className='text-sm font-medium text-primary'>Phone Number</Text>
              <TextInput
                className='border border-primary/30 bg-primary/5 rounded-xl p-4 text-base text-white'
                placeholder='000-000-0000'
                placeholderTextColor='#6B7280'
              />
            </View>
          </View>
          <View className='mt-4 w-3/4 mx-auto'>
            <Text className='text-gray-text text-center text-xs'>
              By continuing, you agree to our{' '}
              <Link href='/#' className='text-primary'>
                Term of Service
              </Link>{' '}
              and{' '}
              <Link href='/#' className='text-primary'>
                Privacy Policy
              </Link>
            </Text>
          </View>
          <View className='mt-20'>
            <Pressable
              onPress={() => router.push('/verifyPhone')}
              className='bg-primary w-full py-4 rounded-xl flex-row items-center justify-center gap-3'
            >
              <Text className='text-white font-bold text-base text-center'>Next</Text>
              <ArrowRight color='#ffffff' size={16} />
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({});
