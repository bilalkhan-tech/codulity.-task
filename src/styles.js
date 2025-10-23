import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 10,
  },
  card: {
    backgroundColor: '#fff',
    padding: 10,
    marginVertical: 8,
    borderRadius: 10,
    elevation: 2,
  },
  image: {
    width: '100%',
    height: 200,
    resizeMode: 'contain',
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 5,
  },
  price: {
    fontSize: 15,
    color: '#1e88e5',
    marginVertical: 5,
  },
  heart: {
    fontSize: 22,
    textAlign: 'right',
  },
  searchContainer: {
    marginBottom: 10,
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: 10,
    elevation: 2,
  },
  searchInput: {
    height: 40,
    fontSize: 16,
  },
  detailImage: {
    width: '100%',
    height: 300,
    resizeMode: 'contain',
  },
  detailTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginVertical: 10,
  },
  detailPrice: {
    fontSize: 18,
    color: '#1e88e5',
  },
  detailDesc: {
    marginTop: 15,
    fontSize: 15,
    color: '#555',
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 20,
    fontSize: 16,
    color: '#999',
  },
  favButton: {
    alignSelf: 'flex-end',
    marginBottom: 10,
  },
  favText: {
    fontSize: 16,
    color: '#e53935',
    fontWeight: 'bold',
  },
});
