import React, { useState, useEffect } from 'react';
import { 
  StyleSheet, Text, View, TextInput, ScrollView, 
  TouchableOpacity, KeyboardAvoidingView, Platform,
  Modal, Image // أضفنا Modal و Image
} from 'react-native';

export default function App() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [birthDate, setBirthDate] = useState(''); 
  const [password, setPassword] = useState('');
  
  // --- حالة جديدة لمعرفة إذا تم التسجيل بنجاح ---
  const [isRegistered, setIsRegistered] = useState(false);

  const WoodyTheme = {
    yellow: '#fbc02d',
    red: '#d32f2f',
    blue: '#1976d2',
    brown: '#8d6e63',
    green: '#2ecc71',
  };

  // --- دوال التحقق (نفس الشروط المطلوبة) ---
  const getFirstNameError = () => (firstName.length > 0 && firstName.length < 2 ? "Min 2 chars" : "");
  const getLastNameError = () => (lastName.length > 0 && !/^[a-zA-Z0-9]+$/.test(lastName) ? "Letters/Numbers only" : "");
  const getEmailError = () => (email.length > 0 && !/^\S+@\S+\.\S+$/.test(email) ? "Invalid Email" : "");
  const getPhoneError = () => (phone.length > 0 && (phone.length !== 10 || !/^\d+$/.test(phone)) ? "10 digits" : "");
  
  const getAgeError = () => {
    if (birthDate.length === 10) {
      const [day, month, year] = birthDate.split('/').map(Number);
      const birth = new Date(year, month - 1, day);
      const today = new Date();
      let age = today.getFullYear() - birth.getFullYear();
      const m = today.getMonth() - birth.getMonth();
      if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) age--;
      if (age < 21) return "Must be 21+";
      return "";
    }
    return birthDate.length > 0 ? "DD/MM/YYYY" : "";
  };

  const getPasswordError = () => {
    if (password.length === 0) return "";
    if (password.length < 10) return "Min 10 chars";
    if (!/[A-Z]/.test(password)) return "Need Uppercase";
    if (!/[0-9]/.test(password)) return "Need Number";
    return "";
  };

  const handleDateChange = (text) => {
    let cleaned = text.replace(/\D/g, ''); 
    let formatted = cleaned;
    if (cleaned.length > 2) formatted = cleaned.slice(0, 2) + '/' + cleaned.slice(2);
    if (cleaned.length > 4) formatted = formatted.slice(0, 5) + '/' + cleaned.slice(4, 8);
    setBirthDate(formatted.slice(0, 10));
  };

  const [canRegister, setCanRegister] = useState(false);
  useEffect(() => {
    const isValid = firstName.length >= 2 && /^[a-zA-Z0-9]+$/.test(lastName) &&
                    /^\S+@\S+\.\S+$/.test(email) && phone.length === 10 &&
                    getAgeError() === "" && birthDate.length === 10 &&
                    getPasswordError() === "" && password !== "";
    setCanRegister(isValid);
  }, [firstName, lastName, email, phone, birthDate, password]);

  // --- دالة معالجة الضغط على زر التسجيل ---
  const handleRegister = () => {
    if (canRegister) {
      // هنا نقوم بتفعيل النافذة المنبثقة
      setIsRegistered(true);
      
      // اختياري: يمكنكِ إضافة كود لإرسال البيانات للخادم هنا
      console.log("Registered with:", { firstName, lastName, email, phone, birthDate });
    }
  };

  const renderField = (label, value, setter, placeholder, errorMsg, isPassword = false, isDate = false) => {
    const hasText = value.length > 0;
    const isValid = hasText && errorMsg === "";

    return (
      <View style={styles.inputGroup}>
        <View style={styles.labelRow}>
          <Text style={styles.label}>{label}</Text>
          {hasText && <Text style={[styles.statusLabel, { color: isValid ? WoodyTheme.green : WoodyTheme.red }]}>{isValid ? 'Valid' : 'Invalid'}</Text>}
        </View>
        <View style={[styles.inputWrapper, hasText ? (isValid ? styles.validBorder : styles.invalidBorder) : styles.defaultBorder]}>
          <TextInput
            style={styles.input}
            value={value}
            onChangeText={isDate ? handleDateChange : setter}
            placeholder={placeholder}
            secureTextEntry={isPassword}
            outlineStyle="none"
          />
          <Text style={styles.icon}>{isDate ? '📅' : (hasText ? (isValid ? '✅' : '❌') : '')}</Text>
        </View>
        {hasText && !isValid && <Text style={styles.errorMessage}>{errorMsg}</Text>}
      </View>
    );
  };

  return (
    <View style={styles.webContainer}>
      <View style={styles.phoneFrame}>
        <KeyboardAvoidingView behavior="padding" style={{ flex: 1 }}>
          <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
            <Text style={styles.title}>You've Got a Friend! 🤠</Text>
            <Text style={styles.subtitle}>To Infinity and Beyond!</Text>

            {renderField("First Name", firstName, setFirstName, "Woody", getFirstNameError())}
            {renderField("Username", lastName, setLastName, "Woody123", getLastNameError())}
            {renderField("Email", email, setEmail, "woody@toy.com", getEmailError())}
            {renderField("Phone", phone, setPhone, "05XXXXXXXX", getPhoneError())}
            {renderField("Birth Date", birthDate, handleDateChange, "DD/MM/YYYY", getAgeError(), false, true)}
            {renderField("Password", password, setPassword, "••••••••", getPasswordError(), true)}

            <TouchableOpacity 
              style={[styles.btn, { backgroundColor: canRegister ? WoodyTheme.blue : '#bdc3c7' }]}
              disabled={!canRegister}
              onPress={handleRegister} // ربط الزر بدالة التسجيل
            >
              <Text style={styles.btnText}>{canRegister ? "REGISTER NOW" : "INCOMPLETE"}</Text>
            </TouchableOpacity>
          </ScrollView>
        </KeyboardAvoidingView>
      </View>

      {/* --- النافذة المنبثقة (Modal) بعد التسجيل --- */}
      <Modal
        animationType="fade" // حركة ظهور ناعمة
        transparent={true} // خلفية شبه شفافة
        visible={isRegistered} // تظهر فقط عندما تكون الحالة true
        onRequestClose={() => setIsRegistered(false)} // للسماح بإغلاقها
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {/* عنوان الترحيب بثيم وودي */}
            <Text style={styles.modalTitle}>You've Got a Friend in me! 🤠</Text>
            
            {/* استخدام أيقونة مؤقتة بدلاً من الصورة لضمان العمل على الويب */}
            <Text style={styles.modalEmoji}>🌟</Text> 
            
            <Text style={styles.modalText}>
              Congratulations, {firstName}! {"\n"}
              You're now part of Woody's Roundup!
            </Text>
            
            {/* زر لإغلاق النافذة */}
            <TouchableOpacity 
              style={styles.closeBtn}
              onPress={() => setIsRegistered(false)}
            >
              <Text style={styles.closeBtnText}>REACH FOR THE SKY!</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  webContainer: {
    flex: 1,
    backgroundColor: '#e1f5fe', 
    alignItems: 'center',
    justifyContent: 'center',
  },
  phoneFrame: {
    width: Platform.OS === 'web' ? 340 : '100%', 
    height: Platform.OS === 'web' ? '85vh' : '100%', 
    backgroundColor: '#fff',
    borderRadius: 25,
    borderWidth: 6,
    borderColor: '#8d6e63', 
    overflow: 'hidden',
  },
  scrollContent: { paddingHorizontal: 20, paddingVertical: 15 }, 
  title: { fontSize: 18, fontWeight: 'bold', textAlign: 'center', color: '#1976d2' },
  subtitle: { fontSize: 11, textAlign: 'center', marginBottom: 15, color: '#fbc02d', fontWeight: 'bold' },
  inputGroup: { marginBottom: 8 }, 
  labelRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 2 },
  label: { fontSize: 11, fontWeight: 'bold', color: '#8d6e63' },
  statusLabel: { fontSize: 9, fontWeight: '900' },
  inputWrapper: { flexDirection: 'row', alignItems: 'center', borderWidth: 2, borderRadius: 8, paddingHorizontal: 8, height: 38 }, 
  input: { flex: 1, height: '100%', fontSize: 13, outlineStyle: 'none' },
  defaultBorder: { borderColor: '#dcdde1' },
  validBorder: { borderColor: '#2ecc71' },
  invalidBorder: { borderColor: '#d32f2f' },
  errorMessage: { color: '#d32f2f', fontSize: 9, marginTop: 1, fontWeight: '600' },
  icon: { fontSize: 12, marginLeft: 4 },
  btn: { padding: 12, borderRadius: 10, alignItems: 'center', marginTop: 10 },
  btnText: { color: 'white', fontWeight: 'bold', fontSize: 14 },
  
  // --- تنسيقات النافذة المنبثقة (Modal Styles) ---
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)', // خلفية معتمة
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  modalContent: {
    width: Platform.OS === 'web' ? 300 : '90%',
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 25,
    alignItems: 'center',
    borderWidth: 4,
    borderColor: '#fbc02d', // إطار أصفر بثيم وودي
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 10,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#1976d2', // أزرق جينز
    marginBottom: 10,
  },
  modalEmoji: {
    fontSize: 50, // نجمة كبيرة بدلاً من الصورة
    marginVertical: 15,
  },
  modalText: {
    fontSize: 14,
    textAlign: 'center',
    color: '#555',
    marginBottom: 20,
    lineHeight: 20,
  },
  closeBtn: {
    backgroundColor: '#d32f2f', // أحمر بندانا
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
  },
  closeBtnText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14,
  },
});

