import React, { useState, useCallback } from 'react';
import {
    StyleSheet,
    View,
    Text,
    TextInput,
    Button,
    ScrollView,
    Alert,
    Keyboard,
    TouchableOpacity,
    ActivityIndicator
} from 'react-native';
import { supabase } from '../lib/supabase';
import { router, useFocusEffect } from 'expo-router';

interface Product {
    id: number;
    title: string;
    price: number;
    description: string;
    category: string;
    image: string;
}

export default function AdminScreen() {
    const [id, setId] = useState('');
    const [title, setTitle] = useState('');
    const [price, setPrice] = useState('');
    const [description, setDesc] = useState('');
    const [category, setCategory] = useState('');
    const [image, setImage] = useState('');

    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(false);

    const DEFAULT_IMAGE = 'https://placehold.co/400?text=Sem+Imagem';

    const fetchProducts = async () => {
        setLoading(true);
        const { data, error } = await supabase
            .from('products')
            .select('*')
            .order('id', { ascending: true }); 

        if (error) console.error(error);
        else setProducts(data || []);
        setLoading(false);
    };

    useFocusEffect(
        useCallback(() => {
            fetchProducts();
        }, [])
    );

    const handleSelectProduct = (item: Product) => {
        setId(item.id.toString());
        setTitle(item.title);
        setPrice(item.price.toString());
        setDesc(item.description || '');
        setCategory(item.category || '');
        setImage(item.image || '');
        Alert.alert('Editando', `Você selecionou: ${item.title}`);
    };

    const clear = () => {
        setId(''); setTitle(''); setPrice(''); setDesc(''); setCategory(''); setImage('');
        Keyboard.dismiss();
    };

    const handleLogout = () => router.replace('/');

    const handleAdd = async () => {

        if (!title || !price || !description || !category) {
            Alert.alert('Atenção', 'Preencha Título, Preço, Categoria e Descrição.');
            return;
        }

        const priceFormatted = parseFloat(price.replace(',', '.'));
        if (isNaN(priceFormatted)) { Alert.alert('Erro', 'Preço inválido.'); return; }

        const finalImage = image.trim() === '' ? DEFAULT_IMAGE : image;

        const { error } = await supabase.from('products').insert([{
            title,
            price: priceFormatted,
            description,
            category,
            image: finalImage 
        }]);

        if (error) Alert.alert('Erro', error.message);
        else {
            Alert.alert('Sucesso', 'Produto Criado!');
            clear();
            fetchProducts();
        }
    };

    const handleUpdate = async () => {
        if (!id) return Alert.alert('Erro', 'Informe o ID.');
        const updates: any = {};

        if (title) updates.title = title;
        if (price) updates.price = parseFloat(price.replace(',', '.'));
        if (description) updates.description = description;
        if (category) updates.category = category;
        if (image) updates.image = image;

        const { error } = await supabase.from('products').update(updates).eq('id', id);

        if (error) Alert.alert('Erro', error.message);
        else {
            Alert.alert('Sucesso', 'Produto Atualizado!');
            clear();
            fetchProducts();
        }
    };

    const handleDelete = async () => {
        if (!id) return Alert.alert('Erro', 'Informe o ID.');

        Alert.alert(
            "Confirmar Exclusão",
            "Tem certeza que deseja apagar este produto?",
            [
                { text: "Cancelar", style: "cancel" },
                {
                    text: "Excluir",
                    style: 'destructive',
                    onPress: async () => {
                        const { error } = await supabase.from('products').delete().eq('id', id);
                        if (error) Alert.alert('Erro', error.message);
                        else {
                            Alert.alert('Deletado', 'Produto removido com sucesso.');
                            clear();
                            fetchProducts();
                        }
                    }
                }
            ]
        );
    };

    return (
        <View style={styles.container}>
            <View style={styles.topBar}>
                <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 16 }}>Modo Gerente</Text>
                <Button title="Sair" onPress={handleLogout} color="#555" />
            </View>

            <ScrollView contentContainerStyle={styles.form} keyboardShouldPersistTaps="handled">
                <Text style={styles.label}>Gerenciar Estoque</Text>

                <View style={styles.idContainer}>
                    <Text style={styles.sectionText}>ID (Automático ao tocar na lista):</Text>
                    <TextInput
                        style={[styles.input, { borderColor: '#007bff', borderWidth: 2 }]}
                        placeholder="ID" value={id} onChangeText={setId} keyboardType="numeric"
                    />
                </View>

                <Text style={styles.sectionText}>Informações do Produto:</Text>
                <TextInput style={styles.input} placeholder="Título *" value={title} onChangeText={setTitle} />
                <TextInput style={styles.input} placeholder="Categoria *" value={category} onChangeText={setCategory} />
                <TextInput style={styles.input} placeholder="Preço *" value={price} onChangeText={setPrice} keyboardType="numeric" />

                <TextInput
                    style={styles.input}
                    placeholder="URL da Imagem (Opcional)"
                    value={image}
                    onChangeText={setImage}
                    autoCapitalize="none"
                />

                <TextInput style={[styles.input, { height: 60 }]} placeholder="Descrição *" value={description} onChangeText={setDesc} multiline />

                <View style={styles.buttonContainer}>
                    <Button title="CADASTRAR" onPress={handleAdd} color="#28a745" />
                    <View style={{ flexDirection: 'row', gap: 10 }}>
                        <View style={{ flex: 1 }}><Button title="SALVAR" onPress={handleUpdate} color="#ffc107" /></View>
                        <View style={{ flex: 1 }}><Button title="EXCLUIR" onPress={handleDelete} color="#dc3545" /></View>
                    </View>
                    <Button title="LIMPAR" onPress={clear} color="#6c757d" />
                </View>
                <View style={styles.divider} />
                <Text style={styles.label}>Produtos Cadastrados</Text>

                {loading ? <ActivityIndicator size="large" color="#333" /> : (
                    <View>
                        {products.map((item) => (
                            <TouchableOpacity key={item.id} onPress={() => handleSelectProduct(item)} style={styles.logItem}>
                                <View style={styles.logIdCircle}>
                                    <Text style={styles.logIdText}>{item.id}</Text>
                                </View>
                                <View style={{ flex: 1 }}>
                                    <Text style={styles.logTitle}>{item.title}</Text>
                                    <Text style={styles.logCategory}>{item.category}</Text>
                                </View>
                                <Text style={{ color: '#007bff', fontWeight: 'bold' }}>Editar</Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                )}
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f2f2f2' },
    topBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 15, paddingTop: 40, backgroundColor: '#333' },
    form: { padding: 20, paddingBottom: 50 },
    label: { fontSize: 20, fontWeight: 'bold', marginBottom: 10, textAlign: 'center', color: '#333', marginTop: 10 },
    sectionText: { fontSize: 12, color: '#666', marginBottom: 5, fontWeight: '600' },
    input: { backgroundColor: '#fff', padding: 10, borderRadius: 8, marginBottom: 10, borderWidth: 1, borderColor: '#ddd', fontSize: 16 },
    idContainer: { backgroundColor: '#e9ecef', padding: 10, borderRadius: 8, marginBottom: 15 },
    divider: { height: 1, backgroundColor: '#ccc', marginVertical: 20 },
    buttonContainer: { gap: 10, marginTop: 5 },
    logItem: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', padding: 12, borderRadius: 8, marginBottom: 8, elevation: 1 },
    logIdCircle: { width: 32, height: 32, borderRadius: 16, backgroundColor: '#333', justifyContent: 'center', alignItems: 'center', marginRight: 12 },
    logIdText: { color: '#fff', fontWeight: 'bold', fontSize: 12 },
    logTitle: { fontWeight: 'bold', color: '#333', fontSize: 15 },
    logCategory: { fontSize: 12, color: '#666' }
});