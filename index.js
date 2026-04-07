import React, { useState } from "react";
import { StyleSheet, View, Text, Button,Image,Alert  } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import * as ImagePicker from "expo-image-picker";

export default function App() {
  const [image, setImage] = useState(null);

  const SelesctImage = async () => {
  const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
        Alert.alert('Permrrission Denied ><', 'You need to give permission to access the media library to select an image!');
        return;
      }
 
      try {
        let result = await ImagePicker.launchImageLibraryAsync({
          mediaTypes: ['Images'],
          allowsEditing: true,
          aspect: [1, 1],
          quality: 1,
        });

        if (!result.canceled) {
          setImage(result.assets[0].uri);
        }  
      } catch (error) {
        console.log('Error picking image:', error);
        Alert.alert('Error', 'An error occurred while trying to select an image. Please try again <3');
      }
   };

   return (
    <SafeAreaView style={styles.container}>
    <View style={styles.content}>
        <Text style={styles.title}> Image Picker </Text>
     
        <Button title="Select Image" onPress={SelesctImage} />
     
      {image ? (
          <View style={{ alignItems: 'center' }}>
            <Image source={{ uri: image }} style={styles.image} />
          </View>
        ) : (
    <View style={[styles.image, styles.placeholder]}>
       <Text>No image selected.</Text>
    </View> 
    )}
    </View>
    </SafeAreaView>
   );   
}

const styles = StyleSheet.create({
    container: {flex: 1,backgroundColor: '#f5f5f5'},
    content: {flex: 1, justifyContent: 'center', alignItems: 'center'},
    title: {fontSize: 22, fontWeight: 'bold', marginBottom: 20},
    image: {width: 300, height: 300, borderRadius: 15, marginTop: 20, borderRadius: 1, borderColor: '#ccc' ,},

    placeholder: {justifyContent: 'center', alignItems: 'center', backgroundColor: '#e0e0e0' , borderStyle: 'dashed', }, 所以有錯誤嗎
});
