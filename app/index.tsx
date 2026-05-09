import AntDesign from '@expo/vector-icons/AntDesign';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

import { Image, KeyboardAvoidingView, Platform, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#f5f5f7',
      paddingHorizontal: 16,
      justifyContent: 'center',
    },

    logoContainer: {
      alignItems: 'center',
      marginBottom: 50,
    },

    logoShape: {
      width: 60,
      height: 60,
      marginBottom: 30,
    },

    title: {
      fontSize: 34,
      fontWeight: '700',
      color: '#1d1d1f',
    },

    subtitle: {
      fontSize: 14,
      textAlign: 'center',
      color: '#86868b',
      fontWeight: '500',
      marginTop: 10,

    },

    inputWrapper: {
      marginBottom: 20,
      position: 'relative',
    },

    inputIcon: {
      position: 'absolute',
      top: 42,
      left: 16,
      zIndex: 1,
    },

    label: {
      fontSize: 14,
      fontWeight: '800',
      marginBottom: 8,
      color: '#222',
    },

    inputFieldStyle: {
      flexDirection: 'row',
      alignItems: 'center',
      borderWidth: 1,
      borderColor: '#ddd',
      borderRadius: 18,
      paddingHorizontal: 16,
      height: 58,
      paddingLeft: 48,
      backgroundColor: '#FFF',
    },

    buttonStyle: {
      backgroundColor: '#8CD300',
      height: 58,
      borderRadius: 18,
      justifyContent: 'center',
      alignItems: 'center',
      marginTop: 10,
    },

    buttonText: {
      color: '#FFF',
      fontSize: 18,
      fontWeight: '700',
    },

    socialContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      marginTop: 35,
      gap: 8,
    },

    socialButton: {
      width: 58,
      height: 58,
      borderWidth: 1.5,
      borderColor: '#DDD',
      borderRadius: 18,
      justifyContent: 'center',
      alignItems: 'center',
    },

    footer: {
      flexDirection: 'row',
      justifyContent: 'center',
      marginTop: 30,
    },

    footerText: {
      color: '#555',
    },

    signUp: {
      color: '#8CD300',
      fontWeight: '700',
      textDecorationLine: 'underline',
    },

    forgotPassword: {
      textAlign: 'center',
      marginTop: 14,
      color: '#8CD300',
      fontWeight: '600',
      textDecorationLine: 'underline',
    },
  });
  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}>
        <View style={styles.logoContainer}>
          <Image
            source={require("../assets/images/Logo.png")}
            style={styles.logoShape}
          />
          <Text style={styles.title}>
            Sign In
          </Text>
          <Text style={styles.subtitle}>
            Let's experience the joy of telecare AI.
          </Text>
        </View>
        <View style={styles.inputWrapper}>
          <Text style={styles.label}>Email Address</Text>
          <MaterialCommunityIcons style={styles.inputIcon} name="email-outline" size={24} color="black" />
          <TextInput
            placeholder="Enter your Email..."
            style={styles.inputFieldStyle}
          />
        </View>
        <View style={styles.inputWrapper}>
          <Text style={styles.label}>Password</Text>
          <MaterialIcons style={styles.inputIcon} name="lock-outline" size={24} color="black" />
          <TextInput
            placeholder="Enter your Password..."
            secureTextEntry
            style={styles.inputFieldStyle}
          />
        </View>
        <View>
          <Pressable style={styles.buttonStyle}>
            <Text style={styles.buttonText}>
              Sign In &nbsp;&nbsp;&nbsp;<FontAwesome6 name="arrow-right" size={18} color="white" />
            </Text>
          </Pressable>
        </View>
        <View style={styles.socialContainer}>
          <Pressable style={styles.socialButton}>
            <FontAwesome6 name="facebook-f" size={24} color="black" />
          </Pressable>
          <Pressable style={styles.socialButton}>
            <AntDesign name="google" size={24} color="black" />
          </Pressable>
          <Pressable style={styles.socialButton}>
            <FontAwesome6 name="instagram" size={24} color="black" />
          </Pressable>
        </View>
        <View style={styles.footer}>
          <Text style={styles.footerText}>Don't have an account? </Text>
          <Pressable>
            <Text style={styles.signUp}>Sign Up.</Text>
          </Pressable>
        </View>
        <Pressable>
          <Text style={styles.forgotPassword}>Forgot Password?</Text>
        </Pressable>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
