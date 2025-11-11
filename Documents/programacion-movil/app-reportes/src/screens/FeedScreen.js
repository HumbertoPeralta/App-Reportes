import React from 'react';
import { View, Text, FlatList, Button, StyleSheet } from 'react-native';
import ReportCard from '../components/ReportCard';

export default function FeedScreen({ navigation, reports }) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Feed de Reportes</Text>
        <Button
          title="+ Agregar"
          onPress={() => navigation.navigate('Nuevo Reporte')}
        />
      </View>

      <FlatList
        data={reports}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => <ReportCard report={item} />}
        ListEmptyComponent={
          <Text style={{ textAlign: 'center', marginTop: 20 }}>
            No hay reportes todavía.
          </Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 10 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  title: { fontSize: 22, fontWeight: 'bold' },
});