import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  imageContainer: {
    flex: 1,
    width: "100%",
    height: "100%",
    overflow: "hidden",
    alignItems: "center"

  },
  logoContainer: {
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    height: 200,
    resizeMode: "contain",

  },
  imageLogo: {
    flex: 1,
    width: "65%",
    resizeMode: "contain"
  },
  carBrand: {
    color: "#fff",
    fontWeight: "400",
    fontSize: 18,
    fontStyle: "italic"
  },
  carName: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 20,
    fontStyle: "italic"
  },
  image: {
    flex: 1,
    width: "100%",
    height: "100%",
    resizeMode: "contain"
  },
  priceLabelContainer:{
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    marginTop: 10,
    width: "80%",
  }, 
  priceLabel:{
    fontSize: 22,
    color: "#fff",
  }
});