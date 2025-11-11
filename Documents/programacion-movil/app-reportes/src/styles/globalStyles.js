import { StyleSheet } from 'react-native';

export const globalStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 15,
    paddingHorizontal: 15,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  addButton: {
    backgroundColor: '#007BFF',
    borderRadius: 10,
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  addButtonText: {
    color: '#fff',
    fontSize: 16,
  },

  // Tarjeta del reporte
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 15,
    marginHorizontal: 15,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 35,
    height: 35,
    borderRadius: 20,
    marginRight: 8,
  },
  userName: {
    fontWeight: 'bold',
  },
  userLocation: {
    color: 'gray',
    fontSize: 13,
  },
  timeText: {
    color: 'gray',
    fontSize: 13,
  },
  reportImage: {
    borderWidth: 1,
    borderColor: '#eee',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    height: 130,
    marginVertical: 10,
  },
  reportEmoji: {
    fontSize: 28,
  },
  reportImageText: {
    color: 'gray',
    marginTop: 4,
  },
  reportDescription: {
    marginBottom: 10,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  actionButton: {
    backgroundColor: '#f8f8f8',
    borderRadius: 20,
    paddingVertical: 6,
    paddingHorizontal: 15,
  },

  // Pantalla de nuevo reporte
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 15,
    marginBottom: 5,
  },
  blueButton: {
    backgroundColor: '#007BFF',
    borderRadius: 8,
    paddingVertical: 10,
    alignItems: 'center',
  },
  blueButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
  locationText: {
    color: 'gray',
    marginTop: 5,
  },
  imageBox: {
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#ccc',
    borderRadius: 10,
    height: 150,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 5,
  },
  textArea: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    height: 100,
    textAlignVertical: 'top',
    marginBottom: 20,
  },
  greenButton: {
    backgroundColor: '#28A745',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
  },
  greenButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
});
