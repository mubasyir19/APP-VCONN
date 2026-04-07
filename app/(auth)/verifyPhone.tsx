import { useRouter } from 'expo-router';
import { ArrowLeft, ArrowRight } from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function VerifyPhone() {
  const router = useRouter();
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const [timer, setTimer] = useState(59);

  // Logika Timer
  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleKeyPress = (val: string) => {
    const emptyIndex = code.findIndex((digit) => digit === '');
    if (emptyIndex !== -1) {
      const newCode = [...code];
      newCode[emptyIndex] = val;
      setCode(newCode);
    }
  };

  const handleBackspace = () => {
    const lastFilledIndex = code.map((d) => d !== '').lastIndexOf(true);
    if (lastFilledIndex !== -1) {
      const newCode = [...code];
      newCode[lastFilledIndex] = '';
      setCode(newCode);
    }
  };

  return (
    <SafeAreaView edges={['top', 'bottom']} className='flex-1 bg-[#0B1C1A]'>
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className='w-full px-6 py-3 flex-row items-center justify-between'>
          <Pressable onPress={() => router.back()}>
            <ArrowLeft color='#ffffff' size={24} />
          </Pressable>
          <Text className='text-white font-semibold text-lg'>Verify your number</Text>
          <View></View>
        </View>

        {/* Title Section */}
        <View className='mt-10 px-10'>
          <Text className='text-white font-bold text-3xl text-center'>Verify your number</Text>
          <Text className='mt-3 text-gray-400 text-center leading-6'>
            Enter the 6-digit code sent to your phone{'\n'}
            <Text className='text-[#10836E]'>+1 (555) 000-1234</Text>
          </Text>
        </View>

        {/* OTP Input Boxes */}
        <View className='flex-row justify-center gap-2 mt-12 px-6'>
          {code.map((digit, index) => (
            <View
              key={index}
              className={`w-12 h-14 rounded-xl border-2 items-center justify-center bg-[#112926] 
                ${digit ? 'border-transparent' : index === code.findIndex((d) => d === '') ? 'border-[#10836E]' : 'border-transparent'}`}
            >
              <Text className='text-white text-2xl font-bold'>{digit || '·'}</Text>
            </View>
          ))}
        </View>

        {/* Resend Logic */}
        <View className='mt-8 items-center'>
          <View className='flex-row items-center mb-4'>
            <Text className='text-gray-400 text-sm'>🕒 Resend code in 0:{timer < 10 ? `0${timer}` : timer}</Text>
          </View>
          <Pressable className='mb-4'>
            <Text className='text-[#10836E] font-bold tracking-widest text-xs uppercase'>Resend via SMS</Text>
          </Pressable>
          <Pressable>
            <Text className='text-[#10836E] font-bold tracking-widest text-xs uppercase'>Call me instead</Text>
          </Pressable>
        </View>

        {/* Custom Number Pad */}
        <View className='px-8 py-10'>
          <View className='flex-wrap flex-row justify-between w-full'>
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, '', 0, 'back'].map((item, index) => (
              <Pressable
                key={index}
                onPress={() => (item === 'back' ? handleBackspace() : item !== '' && handleKeyPress(item.toString()))}
                className='w-[30%] aspect-square items-center justify-center mb-2'
              >
                {item === 'back' ? (
                  <Text className='text-white text-3xl'>⌫</Text>
                ) : (
                  <Text className='text-white text-3xl font-medium'>{item}</Text>
                )}
              </Pressable>
            ))}
          </View>

          {/* Submit Button */}
          <Pressable
            onPress={() => console.log('Verify Code:', code.join(''))}
            className='bg-primary w-full mt-6 py-4 rounded-xl flex-row justify-center items-center gap-3'
          >
            <Text className='text-white font-bold text-base'>Verify & Proceed</Text>
            <ArrowRight color='#ffffff' size={16} />
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
