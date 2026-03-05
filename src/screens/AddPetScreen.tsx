import React, { useState } from 'react';
import {
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import colors from '../themes/colors';
import Input from '../components/Input';
import Button from '../components/Button';
import apiManager from '../api/apiManager';
import endpoints from '../api/endpoints';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import Toast from '../components/Toast';
import {
  getValidationErrors,
  PetFormErrors,
  petFormSchema,
} from '../utils/validations';
import * as yup from 'yup';

const AddPetScreen = () => {
  const [imageUri, setImageUri] = useState('');
  console.log(imageUri);
  const [name, setName] = useState('');
  const [breed, setBreed] = useState('');
  const [age, setAge] = useState('');
  const [price, setPrice] = useState('');
  const [errors, setErrors] = useState<PetFormErrors>({
    name: '',
    breed: '',
    age: '',
    price: '',
  });
  const [isFetchingImage, setIsFetchingImage] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [toast, setToast] = useState({
    visible: false,
    message: '',
    type: 'success' as 'success' | 'error',
  });

  const handlePickImage = () => {
    Alert.alert('Select Image', 'Choose source', [
      {
        text: 'Camera',
        onPress: () =>
          launchCamera({ mediaType: 'photo' }, res => {
            if (res.assets?.[0]?.uri) {
              setImageUri(res.assets[0].uri);
            }
          }),
      },
      {
        text: 'Gallery',
        onPress: () =>
          launchImageLibrary({ mediaType: 'photo' }, res => {
            if (res.assets?.[0]?.uri) {
              setImageUri(res.assets[0].uri);
            }
          }),
      },
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  const handleFetchImage = async () => {
    setIsFetchingImage(true);
    try {
      const data = await apiManager({
        endPoint: endpoints.randomDogImage,
        method: 'get',
      });
      if (data?.message) {
        setImageUri(data.message);
      }
    } catch (e: any) {
      showToast(e.message || 'Failed to fetch image', 'error');
    } finally {
      setIsFetchingImage(false);
    }
  };
  const validateForm = async () => {
    try {
      await petFormSchema.validate(
        { name, breed, age, price },
        { abortEarly: false },
      );
      setErrors({ name: '', breed: '', age: '', price: '' });
      return true;
    } catch (e) {
      if (e instanceof yup.ValidationError) {
        setErrors(getValidationErrors(e));
      }

      return false;
    }
  };

  const handleSubmit = async () => {
    const isValid = await validateForm();
    if (!isValid) return;
    setIsLoading(true);
    try {
      const data = await apiManager({
        endPoint: endpoints.submitPet,
        method: 'post',
        params: { name, breed, age, price },
      });

      if (data?.id) {
        showToast('Pet submitted successfully!', 'success');
      }
    } catch (e: any) {
      showToast(e.message || 'Something went wrong. Try again.', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const showToast = (message: string, type: 'success' | 'error') => {
    setToast({ visible: true, message, type });
    setTimeout(() => {
      setToast(prev => ({ ...prev, visible: false }));
    }, 3000);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Add New Pet</Text>

      {/* Image Picker */}
      <TouchableOpacity style={styles.imagePicker} onPress={handlePickImage}>
        {imageUri ? (
          <Image source={{ uri: imageUri }} style={styles.previewImage} />
        ) : (
          <Text style={styles.imagePlaceholder}>📷 Tap to Upload Photo</Text>
        )}
      </TouchableOpacity>

      <Button
        label="Fetch Random Pet Images"
        onPress={handleFetchImage}
        variant="outline"
        loading={isFetchingImage}
        style={styles.fetchBtn}
      />

      <Input
        label="Pet Name"
        placeholder="e.g. Max"
        value={name}
        onChangeText={setName}
        error={errors.name}
      />

      <Input
        label="Breed"
        placeholder="e.g. Golden Retriever"
        value={breed}
        onChangeText={setBreed}
        error={errors.breed}
      />

      <Input
        label="Age"
        placeholder="e.g. 2"
        keyboardType="numeric"
        value={age}
        onChangeText={setAge}
        error={errors.age}
      />

      <Input
        label="Price ($)"
        placeholder="e.g. 250"
        keyboardType="numeric"
        value={price}
        onChangeText={setPrice}
        error={errors.price}
      />

      <Button
        label="Submit Pet"
        onPress={handleSubmit}
        style={styles.submitBtn}
        loading={isLoading}
      />
      <Toast
        message={toast.message}
        type={toast.type}
        visible={toast.visible}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: 16,
    paddingBottom: 40,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.black,
    marginVertical: 8,
  },
  imagePicker: {
    height: 160,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
    backgroundColor: colors.white,
    overflow: 'hidden',
  },
  previewImage: {
    width: '100%',
    height: '100%',
  },
  imagePlaceholder: {
    fontSize: 15,
    color: colors.gray,
  },
  fetchBtn: {
    marginBottom: 20,
  },
  submitBtn: {
    marginTop: 8,
  },
});

export default AddPetScreen;
