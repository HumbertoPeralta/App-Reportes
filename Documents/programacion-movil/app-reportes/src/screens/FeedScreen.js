import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import ReportCard from '../components/ReportCard';
import { globalStyles } from '../styles/globalStyles';

const reports = [
  {
    id: 1,
    name: 'Ana García',
    location: 'Centro de la ciudad',
    time: 'Hace 2 horas',
    description: 'Problema con el alumbrado público en la calle principal',
    emoji: '📸',
  },
  {
    id: 2,
    name: 'Carlos Mendoza',
    location: 'Parque Central',
    time: 'Hace 4 horas',
    description: 'Basura acumulada en los contenedores del parque',
    emoji: '🌳',
  },
];

const FeedScreen = () => {
  return (
    <View style={globalStyles.container}>
      <View style={globalStyles.headerContainer}>
        <Text style={globalStyles.title}>Feed de Reportes</Text>
        <TouchableOpacity style={globalStyles.addButton}>
          <Text style={globalStyles.addButtonText}>+ Agregar</Text>
        </TouchableOpacity>
      </View>

      <ScrollView>
        {reports.map(report => (
          <ReportCard key={report.id} report={report} />
        ))}
      </ScrollView>
    </View>
  );
};

export default FeedScreen;
