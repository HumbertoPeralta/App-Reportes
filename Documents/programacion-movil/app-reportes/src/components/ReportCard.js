import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { globalStyles } from '../styles/globalStyles';

const ReportCard = ({ report }) => {
  return (
    <View style={globalStyles.card}>
      <View style={globalStyles.cardHeader}>
        <View style={globalStyles.userInfo}>
          <Image
            source={{ uri: 'https://cdn-icons-png.flaticon.com/512/149/149071.png' }}
            style={globalStyles.avatar}
          />
          <View>
            <Text style={globalStyles.userName}>{report.name}</Text>
            <Text style={globalStyles.userLocation}>{report.location}</Text>
          </View>
        </View>
        <Text style={globalStyles.timeText}>{report.time}</Text>
      </View>

      <View style={globalStyles.reportImage}>
        <Text style={globalStyles.reportEmoji}>{report.emoji}</Text>
        <Text style={globalStyles.reportImageText}>Imagen del reporte</Text>
      </View>

      <Text style={globalStyles.reportDescription}>{report.description}</Text>

      <View style={globalStyles.actions}>
        <TouchableOpacity style={globalStyles.actionButton}>
          <Text>👍 Me gusta</Text>
        </TouchableOpacity>
        <TouchableOpacity style={globalStyles.actionButton}>
          <Text>💬 Comentar</Text>
        </TouchableOpacity>
        <TouchableOpacity style={globalStyles.actionButton}>
          <Text>📤 Compartir</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default ReportCard;
