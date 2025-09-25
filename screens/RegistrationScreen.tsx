import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAuth } from '../contexts/AuthContext';
import ApiService from '../services/api';

export default function RegistrationScreen() {
  const navigation = useNavigation();
  const { user, updateUser } = useAuth();
  const [loading, setLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    phone: '',
    emergencyContactName: '',
    emergencyContactPhone: '',
    dateOfBirth: '',
    profilePicture: ''
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const validateForm = () => {
    const { phone, emergencyContactName, emergencyContactPhone, dateOfBirth } = formData;
    
    if (!phone.trim() || phone.length < 10) {
      Alert.alert('Error', 'Please enter a valid phone number');
      return false;
    }
    
    if (!emergencyContactName.trim()) {
      Alert.alert('Error', 'Please enter emergency contact name');
      return false;
    }
    
    if (!emergencyContactPhone.trim() || emergencyContactPhone.length < 10) {
      Alert.alert('Error', 'Please enter a valid emergency contact phone');
      return false;
    }
    
    if (!dateOfBirth.trim()) {
      Alert.alert('Error', 'Please enter your date of birth');
      return false;
    }
    
    return true;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;
    
    setLoading(true);
    try {
      // Update user profile with additional information
      const profileData = {
        phone: formData.phone.trim(),
        emergencyContactName: formData.emergencyContactName.trim(),
        emergencyContactPhone: formData.emergencyContactPhone.trim(),
        dateOfBirth: formData.dateOfBirth.trim(),
        profilePicture: formData.profilePicture.trim() || '',
      };

      const response = await ApiService.updateProfile(profileData);
      
      // Update user data in context immediately
      if (response.data && response.data.user) {
        updateUser(response.data.user);
      }
      
      Alert.alert(
        'Success', 
        'Profile completed successfully!',
        [
          {
            text: 'OK',
            onPress: () => {
              // Navigation will be handled automatically by auth state change
              // The App.tsx will redirect to Home screen since registration is now complete
            }
          }
        ]
      );
    } catch (error: any) {
      console.error('Registration completion error:', error);
      Alert.alert('Error', error.message || 'Failed to save registration data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#F3E8FF' }}>
      <View style={{ paddingTop: 60, paddingHorizontal: 24 }}>
        <Text style={{ fontSize: 28, fontWeight: 'bold', color: '#1F2937', marginBottom: 8 }}>
          Complete Your Profile
        </Text>
        <Text style={{ fontSize: 16, color: '#6B7280', marginBottom: 32 }}>
          Please provide the following details to complete your registration
        </Text>

        <View style={{ marginBottom: 20 }}>
          <Text style={{ fontSize: 16, fontWeight: '600', color: '#374151', marginBottom: 8 }}>
            Phone Number *
          </Text>
          <TextInput
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: 12,
              padding: 16,
              fontSize: 16,
              borderWidth: 1,
              borderColor: '#E5E7EB'
            }}
            placeholder="Enter your phone number"
            value={formData.phone}
            onChangeText={(value) => handleInputChange('phone', value)}
            keyboardType="phone-pad"
          />
        </View>

        <View style={{ marginBottom: 20 }}>
          <Text style={{ fontSize: 16, fontWeight: '600', color: '#374151', marginBottom: 8 }}>
            Emergency Contact Name *
          </Text>
          <TextInput
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: 12,
              padding: 16,
              fontSize: 16,
              borderWidth: 1,
              borderColor: '#E5E7EB'
            }}
            placeholder="Enter emergency contact name"
            value={formData.emergencyContactName}
            onChangeText={(value) => handleInputChange('emergencyContactName', value)}
          />
        </View>

        <View style={{ marginBottom: 20 }}>
          <Text style={{ fontSize: 16, fontWeight: '600', color: '#374151', marginBottom: 8 }}>
            Emergency Contact Phone *
          </Text>
          <TextInput
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: 12,
              padding: 16,
              fontSize: 16,
              borderWidth: 1,
              borderColor: '#E5E7EB'
            }}
            placeholder="Enter emergency contact phone"
            value={formData.emergencyContactPhone}
            onChangeText={(value) => handleInputChange('emergencyContactPhone', value)}
            keyboardType="phone-pad"
          />
        </View>

        <View style={{ marginBottom: 20 }}>
          <Text style={{ fontSize: 16, fontWeight: '600', color: '#374151', marginBottom: 8 }}>
            Date of Birth *
          </Text>
          <TextInput
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: 12,
              padding: 16,
              fontSize: 16,
              borderWidth: 1,
              borderColor: '#E5E7EB'
            }}
            placeholder="DD/MM/YYYY"
            value={formData.dateOfBirth}
            onChangeText={(value) => handleInputChange('dateOfBirth', value)}
          />
        </View>

        <View style={{ marginBottom: 20 }}>
          <Text style={{ fontSize: 16, fontWeight: '600', color: '#374151', marginBottom: 8 }}>
            Profile Picture URL (Optional)
          </Text>
          <TextInput
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: 12,
              padding: 16,
              fontSize: 16,
              borderWidth: 1,
              borderColor: '#E5E7EB'
            }}
            placeholder="Enter profile picture URL"
            value={formData.profilePicture}
            onChangeText={(value) => handleInputChange('profilePicture', value)}
            keyboardType="url"
          />
        </View>

        <TouchableOpacity
          onPress={handleSubmit}
          disabled={loading}
          style={{
            backgroundColor: loading ? '#6B7280' : '#111827',
            borderRadius: 12,
            padding: 16,
            alignItems: 'center',
            marginBottom: 40
          }}
        >
          <Text style={{ color: '#FFFFFF', fontSize: 18, fontWeight: '600' }}>
            {loading ? 'Saving...' : 'Complete Registration'}
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
