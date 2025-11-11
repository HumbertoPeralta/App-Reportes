import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

export default function ReportCard({ report }) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: report.image }} style={styles.image} />
      <Text style={styles.desc}>{report.description}</Text>
      <Text style={styles.location}>
        📍 {report.location.latitude.toFixed(4)}, {report.location.longitude.toFixed(4)}
      </Text>
      <Text style={styles.date}>{report.date}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#f9f9f9',
    borderRadius: 12,
    padding: 10,
    marginBottom: 10,
  },
  image: { width: '100%', height: 150, borderRadius: 10 },
  desc: { marginVertical: 5, fontSize: 16 },
  location: { color: '#555' },
  date: { fontSize: 12, color: '#777', textAlign: 'right' },
});