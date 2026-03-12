import React from "react";
import {
View,
Text,
StyleSheet,
Image,
ScrollView,
TextInput
} from "react-native";

export default function ExplorerScreen(){

return(

<ScrollView style={styles.container}>

<Text style={styles.title}>Explorer</Text>

<TextInput
placeholder="Search for meals or area"
style={styles.search}
/>

<Text style={styles.section}>Top Categories</Text>

<View style={styles.row}>

<View style={styles.category}>
<Image
source={{uri:"https://images.unsplash.com/photo-1601924582975-7aa6c1f4e1f2"}}
style={styles.catImg}
/>
<Text style={styles.catText}>Pizza</Text>
</View>

<View style={styles.category}>
<Image
source={{uri:"https://images.unsplash.com/photo-1550547660-d9450f859349"}}
style={styles.catImg}
/>
<Text style={styles.catText}>Burger</Text>
</View>

<View style={styles.category}>
<Image
source={{uri:"https://images.unsplash.com/photo-1551183053-bf91a1d81141"}}
style={styles.catImg}
/>
<Text style={styles.catText}>Steak</Text>
</View>

</View>

<Text style={styles.section}>Popular Items</Text>

<View style={styles.card}>

<Image
source={{uri:"https://images.unsplash.com/photo-1540189549336-e6e99c3679fe"}}
style={styles.food}
/>

<View style={styles.foodInfo}>
<Text style={styles.foodName}>Italian Pizza</Text>
<Text style={styles.foodBy}>By Vietnam Kitchen</Text>

<View style={styles.foodRow}>
<Text style={styles.rating}>⭐ 4.8</Text>
<Text style={styles.price}>$12</Text>
</View>

</View>

</View>


<View style={styles.card}>

<Image
source={{uri:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd"}}
style={styles.food}
/>

<View style={styles.foodInfo}>
<Text style={styles.foodName}>Cheese Burger</Text>
<Text style={styles.foodBy}>By Burger House</Text>

<View style={styles.foodRow}>
<Text style={styles.rating}>⭐ 4.6</Text>
<Text style={styles.price}>$9</Text>
</View>

</View>

</View>


<View style={styles.card}>

<Image
source={{uri:"https://images.unsplash.com/photo-1600891964599-f61ba0e24092"}}
style={styles.food}
/>

<View style={styles.foodInfo}>
<Text style={styles.foodName}>Grilled Steak</Text>
<Text style={styles.foodBy}>By Steak House</Text>

<View style={styles.foodRow}>
<Text style={styles.rating}>⭐ 4.9</Text>
<Text style={styles.price}>$18</Text>
</View>

</View>

</View>

</ScrollView>

);

}

const styles = StyleSheet.create({

container:{
flex:1,
backgroundColor:"#f7f7f7",
padding:15
},

title:{
fontSize:30,
fontWeight:"bold",
marginBottom:10
},

search:{
backgroundColor:"#fff",
padding:12,
borderRadius:10,
marginBottom:20,
shadowColor:"#000",
shadowOpacity:0.1,
shadowRadius:5,
elevation:3
},

section:{
fontSize:18,
fontWeight:"bold",
marginBottom:10
},

row:{
flexDirection:"row",
justifyContent:"space-between",
marginBottom:20
},

category:{
alignItems:"center"
},

catImg:{
width:80,
height:80,
borderRadius:40
},

catText:{
marginTop:5,
fontWeight:"500"
},

card:{
flexDirection:"row",
backgroundColor:"#fff",
borderRadius:12,
marginBottom:15,
overflow:"hidden",
shadowColor:"#000",
shadowOpacity:0.1,
shadowRadius:5,
elevation:3
},

food:{
width:110,
height:100
},

foodInfo:{
flex:1,
padding:10,
justifyContent:"space-between"
},

foodName:{
fontSize:16,
fontWeight:"bold"
},

foodBy:{
color:"gray"
},

foodRow:{
flexDirection:"row",
justifyContent:"space-between"
},

rating:{
color:"#f5a623"
},

price:{
fontWeight:"bold"
}

});