import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    Alert,
    KeyboardAvoidingView,
    Platform,
    ScrollView
} from 'react-native';
import { router } from 'expo-router';

export default function LoginScreen() {
    const [user, setUser] = useState('');
    const [password, setPassword] = useState('');

    const handleClientAccess = () => {

        router.replace('/vitrine');
    };

    const handleAdminAccess = () => {
        if (!user || !password) {
            Alert.alert("Campos Vazios", "Por favor, preencha usuário e senha.");
            return;
        }

        if (user.toLowerCase() === 'admin' && password === '1234') {
            setUser('');    
            setPassword('');
            router.replace('/admin'); 
        } else {
            Alert.alert("Acesso Negado", "Usuário ou senha incorretos.");
        }
    };

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={styles.container}
        >
            <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">

                <View style={styles.header}>
                    <Text style={styles.appTitle}>TechMarket</Text>
                    <Text style={styles.appSubtitle}>Kiosk Solutions</Text>
                </View>

                <View style={styles.cardClient}>
                    <Text style={styles.cardTitleClient}>Bem-vindo!</Text>
                    <Text style={styles.cardDescClient}>
                        Toque abaixo para ver nosso catálogo de produtos.
                    </Text>

                    <TouchableOpacity style={styles.btnClient} onPress={handleClientAccess}>
                        <Text style={styles.btnClientText}>ENTRAR COMO CLIENTE</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.divider}>
                    <View style={styles.line} />
                    <Text style={styles.orText}>ÁREA RESTRITA</Text>
                    <View style={styles.line} />
                </View>

                <View style={styles.cardAdmin}>
                    <Text style={styles.cardTitleAdmin}>Acesso Gerencial</Text>

                    <Text style={styles.label}>Usuário</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Digite seu Usuário"
                        placeholderTextColor="#aaa"
                        value={user}
                        onChangeText={setUser}
                        autoCapitalize="none"
                    />

                    <Text style={styles.label}>Senha</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Digite sua Senha"
                        placeholderTextColor="#aaa"
                        secureTextEntry={true}
                        value={password}
                        onChangeText={setPassword}
                        keyboardType="numeric"
                    />

                    <TouchableOpacity style={styles.btnAdmin} onPress={handleAdminAccess}>
                        <Text style={styles.btnAdminText}>ACESSAR SISTEMA</Text>
                    </TouchableOpacity>
                </View>

            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#eef2f5' },
    scrollContent: { flexGrow: 1, justifyContent: 'center', padding: 20 },
    header: { alignItems: 'center', marginBottom: 30 },
    appTitle: { fontSize: 36, fontWeight: 'bold', color: '#1a1a1a' },
    appSubtitle: { fontSize: 16, color: '#666', letterSpacing: 2, textTransform: 'uppercase' },
    cardClient: {
        backgroundColor: '#fff',
        padding: 25,
        borderRadius: 16,
        alignItems: 'center',
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        marginBottom: 20,
        borderLeftWidth: 5,
        borderLeftColor: '#27ae60'
    },
    cardTitleClient: { fontSize: 22, fontWeight: 'bold', color: '#333', marginBottom: 5 },
    cardDescClient: { textAlign: 'center', color: '#666', marginBottom: 20 },
    btnClient: {
        backgroundColor: '#27ae60',
        paddingVertical: 14,
        width: '100%',
        borderRadius: 8,
        alignItems: 'center'
    },
    btnClientText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
    divider: { flexDirection: 'row', alignItems: 'center', marginVertical: 20 },
    line: { flex: 1, height: 1, backgroundColor: '#ccc' },
    orText: { marginHorizontal: 10, color: '#888', fontWeight: 'bold', fontSize: 12 },
    cardAdmin: {
        backgroundColor: '#fff',
        padding: 25,
        borderRadius: 16,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
    },
    cardTitleAdmin: { fontSize: 18, fontWeight: 'bold', color: '#333', marginBottom: 15, textAlign: 'center' },
    label: { color: '#555', marginBottom: 5, fontWeight: '600' },
    input: {
        backgroundColor: '#f9f9f9',
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8,
        padding: 12,
        marginBottom: 15,
        fontSize: 16,
        color: '#333'
    },
    btnAdmin: {
        backgroundColor: '#2c3e50',
        paddingVertical: 14,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 10
    },
    btnAdminText: { color: '#fff', fontWeight: 'bold', fontSize: 16 }
});