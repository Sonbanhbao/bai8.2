import React, { useContext, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image
} from "react-native";

import { AuthContext } from "../context/AuthContext";

export default function SignInScreen() {

  const { signIn } = useContext(AuthContext);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const [showPassword, setShowPassword] = useState(false);

  const validateEmail = (email) => {
    const regex = /\S+@\S+\.\S+/;
    return regex.test(email);
  };

  const handleLogin = () => {

    let valid = true;

    if (!validateEmail(email)) {
      setEmailError("Email không đúng định dạng");
      valid = false;
    } else {
      setEmailError("");
    }

    if (password.length < 6) {
      setPasswordError("Password phải ≥ 6 ký tự");
      valid = false;
    } else {
      setPasswordError("");
    }

    if (valid) {
      signIn();
    }
  };

  return (

<View style={styles.container}>

<Text style={styles.title}>Sign In</Text>

<Text style={styles.label}>Email ID</Text>

<TextInput
style={[
styles.input,
emailError ? styles.errorInput : null
]}
placeholder="Enter your email here!"
value={email}
onChangeText={setEmail}
/>

{emailError ? <Text style={styles.error}>{emailError}</Text> : null}

<Text style={styles.label}>Password</Text>

<View style={{position:"relative"}}>

<TextInput
style={[
styles.input,
passwordError ? styles.errorInput : null
]}
placeholder="Enter your password here!"
secureTextEntry={!showPassword}
value={password}
onChangeText={setPassword}
/>

<TouchableOpacity
style={styles.showBtn}
onPress={()=>setShowPassword(!showPassword)}
>
<Text>{showPassword ? "Hide" : "Show"}</Text>
</TouchableOpacity>

</View>

{passwordError ? <Text style={styles.error}>{passwordError}</Text> : null}

<Text style={styles.forgot}>Forgot password?</Text>

<TouchableOpacity style={styles.button} onPress={handleLogin}>
<Text style={styles.buttonText}>Sign In</Text>
</TouchableOpacity>

<Text style={{marginTop:20}}>Or sign in with</Text>

<View style={styles.socialRow}>

<TouchableOpacity style={styles.google}>

<Image
source={{uri:"https://cdn-icons-png.flaticon.com/512/281/281764.png"}}
style={styles.icon}
/>

<Text>Google</Text>

</TouchableOpacity>

<TouchableOpacity style={styles.facebook}>
<Text style={{color:"white"}}>Facebook</Text>
</TouchableOpacity>

</View>

<Text style={styles.signup}>
Not yet a member? <Text style={{color:"#f5a623"}}>Sign Up</Text>
</Text>

</View>

  );
}

const styles = StyleSheet.create({

container:{
flex:1,
padding:25,
justifyContent:"center",
backgroundColor:"#fff"
},

title:{
fontSize:32,
fontWeight:"bold",
marginBottom:30,
textAlign:"center"
},

label:{
marginTop:10
},

input:{
borderWidth:1,
borderColor:"#ddd",
borderRadius:8,
padding:12,
marginTop:5
},

errorInput:{
borderColor:"red"
},

error:{
color:"red",
marginTop:5
},

showBtn:{
position:"absolute",
right:10,
top:18
},

forgot:{
textAlign:"right",
color:"#f5a623",
marginTop:10
},

button:{
backgroundColor:"#f5a623",
padding:15,
borderRadius:8,
marginTop:20
},

buttonText:{
textAlign:"center",
color:"white",
fontWeight:"bold"
},

socialRow:{
flexDirection:"row",
justifyContent:"space-between",
marginTop:20
},

google:{
flexDirection:"row",
alignItems:"center",
borderWidth:1,
padding:10,
borderRadius:8,
width:"45%",
justifyContent:"center"
},

facebook:{
backgroundColor:"#3b5998",
padding:10,
borderRadius:8,
width:"45%",
alignItems:"center"
},

icon:{
width:20,
height:20,
marginRight:5
},

signup:{
textAlign:"center",
marginTop:20
}

});