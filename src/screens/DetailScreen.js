import React, { useEffect, useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  Linking,
  ActivityIndicator
} from 'react-native';

import MapView, { Marker } from 'react-native-maps';

import axios from 'axios';

import { LinearGradient } from 'expo-linear-gradient';

export default function DetailScreen({ route }) {

  const { country } = route.params;

  const capital = country.capital?.[0];

  const lat = country.capitalInfo?.latlng?.[0];

  const lng = country.capitalInfo?.latlng?.[1];

  const [weather, setWeather] = useState(null);

  const [loading, setLoading] = useState(true);

  const API_KEY = 'f55844f05b440cdd28d63ebd3a7c9e3a';

  if (!lat || !lng || !capital) {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#020617' }}>
      <Text style={{ color: 'white', textAlign: 'center', padding: 20 }}>
        ⚠️ Este país no tiene datos de ubicación disponibles
      </Text>
    </View>
  );
}

  useEffect(() => {
    getWeather();
  }, []);

  const getWeather = async () => {

    try {

      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lng}&appid=${API_KEY}&units=metric`
      );

      setWeather(response.data);

    } catch (error) {

      console.log(error);
    }

    setLoading(false);
  };

  return (

    <ScrollView style={styles.container}>

      <Image
        source={{ uri: country.flags.png }}
        style={styles.banner}
      />

      <LinearGradient
        colors={['#0F172A', '#020617']}
        style={styles.content}
      >

        <Text style={styles.country}>
          {country.name.common}
        </Text>

        <Text style={styles.capital}>
          📍 Capital:
          {' '}
          {capital}
        </Text>

        <View style={styles.infoCard}>

          <Text style={styles.infoText}>
            🌎 Región:
            {' '}
            {country.region}
          </Text>

          <Text style={styles.infoText}>
            👥 Población:
            {' '}
            {country.population?.toLocaleString()}
          </Text>

        </View>

        <MapView

          style={styles.map}

          initialRegion={{
            latitude: lat,
            longitude: lng,
            latitudeDelta: 5,
            longitudeDelta: 5
          }}
        >

          <Marker
            coordinate={{
              latitude: lat,
              longitude: lng
            }}
            title={capital}
          />

        </MapView>

        <TouchableOpacity

          style={styles.button}

          onPress={() =>
            Linking.openURL(
              `https://www.google.com/maps?q=${lat},${lng}`
            )
          }
        >

          <Text style={styles.buttonText}>
            Abrir en Google Maps
          </Text>

        </TouchableOpacity>

        {
          loading ? (

            <ActivityIndicator
              size="large"
              color="#7C3AED"
            />

          ) : weather && (

            <LinearGradient

              colors={['#87afa0', '#8888a3']}

              style={styles.weatherCard}
            >

              <Text style={styles.temp}>
                {weather?.main?.temp}°C
              </Text>

              <Text style={styles.weather}>
                {weather?.weather?.[0]?.description}
              </Text>

              <Text style={styles.info}>
                💧 Humedad:
                {' '}
                {weather?.main?.humidity}%
              </Text>

              <Text style={styles.info}>
                ☁️ Estado: {weather.weather?.[0]?.main}
                </Text>

              <Text style={styles.info}>
                🌬 Viento:
                {' '}
                {weather?.wind?.speed} m/s
              </Text>

            </LinearGradient>
          )
        }

      </LinearGradient>

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#020617'
  },

  banner: {
    width: '100%',
    height: 260
  },

  content: {
    padding: 20,
    borderTopLeftRadius: 35,
    borderTopRightRadius: 35,
    marginTop: -30
  },

  country: {
    color: 'white',
    fontSize: 38,
    fontWeight: 'bold'
  },

  capital: {
    color: '#CBD5E1',
    fontSize: 18,
    marginTop: 8,
    marginBottom: 20
  },

  infoCard: {
    backgroundColor: '#1E293B',
    borderRadius: 25,
    padding: 18,
    marginBottom: 20
  },

  infoText: {
    color: 'white',
    fontSize: 16,
    marginBottom: 10
  },

  map: {
    width: '100%',
    height: 260,
    borderRadius: 30
  },

  button: {
    backgroundColor: '#375481',
    padding: 18,
    borderRadius: 25,
    marginTop: 20,
    marginBottom: 25
  },

  buttonText: {
    color: 'white',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 16
  },

  weatherCard: {
    borderRadius: 30,
    padding: 25,
    marginBottom: 40
  },

  temp: {
    color: 'white',
    fontSize: 52,
    fontWeight: 'bold'
  },

  weather: {
    color: 'white',
    fontSize: 20,
    marginBottom: 15,
    textTransform: 'capitalize'
  },

  info: {
    color: 'white',
    fontSize: 16,
    marginTop: 10
  }

});