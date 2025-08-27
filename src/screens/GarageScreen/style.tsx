import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        width: '100%',
        backgroundColor: "#1E1E20",
        alignItems: 'center',
        justifyContent: 'center',
    },
    cameraBox: {
        position: 'relative',
        width: 350,
        height: "90%",
        overflow: 'hidden',
        borderColor: '#fff',
        borderWidth: 2,
        borderRadius: 10,
    },
    triangleBorder: {
        position: 'absolute',
        width: 0,
        height: 0,
        borderStyle: 'solid',
        borderTopColor: "#fff",
        borderTopWidth: 20,
        borderRightWidth: 20,
        borderRightColor: 'transparent',}
});