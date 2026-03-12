import React, { useContext } from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import { AuthContext } from "../context/AuthContext";

export default function AccountScreen() {

const { signOut } = useContext(AuthContext);

return (

<View style={styles.container}>

<View style={styles.header} />

<Image
source={require("../assets/avatar.jpg")}
style={styles.avatar}
/>

<View style={styles.card}>

<Text style={styles.name}>Huy Son</Text>

<Text style={styles.job}>Mobile Developer</Text>

<Text style={styles.desc}>
I have above 5 years of experience in native mobile apps development,
now I am learning React Native.
</Text>

</View>

<TouchableOpacity style={styles.button} onPress={signOut}>
<Text style={styles.buttonText}>Sign Out</Text>
</TouchableOpacity>

</View>

);
}

const styles = StyleSheet.create({

container:{
flex:1,
backgroundColor:"#f2f2f2",
alignItems:"center"
},

header:{
width:"100%",
height:180,
backgroundColor:"#6ba8d6",
borderBottomLeftRadius:30,
borderBottomRightRadius:30
},

avatar:{
width:120,
height:120,
borderRadius:60,
marginTop:-60,
borderWidth:4,
borderColor:"#fff"
},

card:{
backgroundColor:"#fff",
width:"85%",
borderRadius:15,
padding:20,
marginTop:20,
alignItems:"center",
shadowColor:"#000",
shadowOpacity:0.1,
shadowRadius:10,
elevation:5
},

name:{
fontSize:24,
fontWeight:"bold"
},

job:{
color:"#6ba8d6",
marginTop:5,
fontWeight:"600"
},

desc:{
marginTop:10,
textAlign:"center",
color:"gray"
},

button:{
marginTop:30,
backgroundColor:"#f5a623",
paddingVertical:12,
paddingHorizontal:40,
borderRadius:25,
shadowColor:"#000",
shadowOpacity:0.2,
shadowRadius:5,
elevation:3
},

buttonText:{
color:"#fff",
fontWeight:"bold",
fontSize:16
}

});