import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Platform,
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
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View>
        <Text style={styles.title}>Add Pet</Text>
        <Text style={styles.subtitle}>Enter your pet details below</Text>
      </View>

      {/* Image Picker Section */}
      <TouchableOpacity
        activeOpacity={0.8}
        style={styles.imagePicker}
        onPress={handlePickImage}
      >
        {imageUri ? (
          <Image source={{ uri: imageUri }} style={styles.previewImage} />
        ) : (
          <View style={styles.imagePlaceholderContainer}>
            <Text style={styles.placeholderIcon}>📸</Text>
            <Text style={styles.imagePlaceholder}>Upload Pet Photo</Text>
          </View>
        )}
      </TouchableOpacity>

      <Button
        label="Generate Random Photo"
        onPress={handleFetchImage}
        variant="outline"
        loading={isFetchingImage}
        style={styles.fetchBtn}
      />

      {/* Form Section */}
      <View style={styles.formSection}>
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

        <View style={styles.row}>
          <View style={styles.flex1}>
            <Input
              label="Age"
              placeholder="e.g. 2"
              keyboardType="numeric"
              value={age}
              onChangeText={setAge}
              error={errors.age}
            />
          </View>
          <View style={styles.flex1}>
            <Input
              label="Price ($)"
              placeholder="e.g. 250"
              keyboardType="numeric"
              value={price}
              onChangeText={setPrice}
              error={errors.price}
            />
          </View>
        </View>

        <Button
          label="Submit Pet Details"
          onPress={handleSubmit}
          style={styles.submitBtn}
          loading={isLoading}
        />
      </View>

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
    padding: 24,
    paddingBottom: 100,
  },
  title: {
    fontSize: 32,
    fontWeight: '900',
    color: colors.black,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: colors.gray,
    marginBottom: 24,
    fontWeight: '500',
  },
  imagePicker: {
    height: 180,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: colors.lightGray,
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    backgroundColor: colors.white,
    overflow: 'hidden',
  },
  previewImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  imagePlaceholderContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholderIcon: {
    fontSize: 40,
    marginBottom: 10,
  },
  imagePlaceholder: {
    fontSize: 14,
    color: colors.gray,
    fontWeight: '600',
  },
  fetchBtn: {
    marginBottom: 30,
    height: 52,
    borderRadius: 16,
  },
  formSection: {
    backgroundColor: colors.white,
    borderRadius: 28,
    padding: 24,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.08,
        shadowRadius: 15,
      },
      android: {
        elevation: 4,
      },
    }),
    borderWidth: 1,
    borderColor: colors.lightGray,
  },
  submitBtn: {
    marginTop: 20,
    height: 58,
    borderRadius: 18,
    backgroundColor: colors.primary,
  },
  row: {
    flexDirection: 'row',
    gap: 15,
  },
  flex1: {
    flex: 1,
  },
});

export default AddPetScreen;
