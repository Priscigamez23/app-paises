import React, { useEffect, useState } from 'react';

import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  ActivityIndicator
} from 'react-native';

import axios from 'axios';

import { LinearGradient } from 'expo-linear-gradient';

export default function HomeScreen({ navigation }) {

  const [countries, setCountries] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCountries();
  }, []);

  const getCountries = async () => {

    try {

      const response = await axios.get(
        'https://restcountries.com/v3.1/all?fields=name,translations,flags,capital,cca3,capitalInfo,region,population'
      );

      setCountries(response.data);
      setFiltered(response.data);

    } catch (error) {

      console.log(error);

      alert('No se pudieron cargar los países');
    }

    setLoading(false);
  };

  const searchCountry = (text) => {

    setSearch(text);

    const filteredData = countries.filter((item) =>
      item.name.common
        .toLowerCase()
        .includes(text.toLowerCase())
    );

    setFiltered(filteredData);
  };

  if (loading) {

    return (

      <View style={styles.loading}>

        <ActivityIndicator
          size="large"
          color="#62a189"
        />

      </View>
    );
  }

  return (

    <View style={styles.container}>

      <Text style={styles.title}>
        Explorar Países 🌎
      </Text>

      <Text style={styles.subtitle}>
        Descubre información del mundo
      </Text>

      <TextInput
        placeholder="Buscar país..."
        placeholderTextColor="#94A3B8"
        style={styles.search}
        value={search}
        onChangeText={searchCountry}
      />

      <FlatList

        data={filtered}

        keyExtractor={(item) => item.cca3}

        showsVerticalScrollIndicator={false}

        renderItem={({ item }) => (

          <TouchableOpacity

            onPress={() =>
              navigation.navigate('Details', {
                country: item
              })
            }
          >

            <LinearGradient

              colors={['#1E293B', '#0F172A']}

              style={styles.card}
            >

              <Image
                source={{ uri: item.flags.png }}
                style={styles.flag}
              />

              <View>

                <Text style={styles.countryName}>
                  {item.name.common}
                </Text>

                <Text style={styles.capital}>
                  Capital:
                  {' '}
                  {item.capital?.[0] || 'No disponible'}
                </Text>

              </View>

            </LinearGradient>

          </TouchableOpacity>
        )}
      />

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#020617',
    paddingTop: 60,
    paddingHorizontal: 20
  },

  title: {
    color: 'white',
    fontSize: 36,
    fontWeight: 'bold'
  },

  subtitle: {
    color: '#CBD5E1',
    marginBottom: 20,
    marginTop: 5,
    fontSize: 15
  },

  search: {
    backgroundColor: '#1E293B',
    borderRadius: 20,
    padding: 15,
    color: 'white',
    marginBottom: 20,
    fontSize: 16
  },

  card: {
    padding: 18,
    borderRadius: 30,
    marginBottom: 18,
    flexDirection: 'row',
    alignItems: 'center',

    shadowColor: '#000',

    shadowOffset: {
      width: 0,
      height: 5
    },

    shadowOpacity: 0.3,

    shadowRadius: 8,

    elevation: 8
  },

  flag: {
    width: 90,
    height: 60,
    borderRadius: 15,
    marginRight: 15
  },

  countryName: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold'
  },

  capital: {
    color: '#CBD5E1',
    marginTop: 6,
    fontSize: 15
  },

  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#020617'
  }

});