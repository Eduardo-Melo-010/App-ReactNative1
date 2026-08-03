import { StyleSheet, ScrollView, View, Image, Text } from "react-native"   

import { Input } from "@/components/input"

export default function Index() {
    return(
       <ScrollView>
            <View style = {styles.container}>
                <Image 
                source = {require ("@/assets/image1.png")}
                style = {styles.illustration}
                />

                <Text style = {styles.title}>Entrar</Text>
                <Text style = {styles.subtitle}>Acesse sua conta com e-mail e senha.</Text>


                <View style = {styles.form}>
                    <Input placeholder = "E-mail" keyboardType="email-address"/>
                    <Input placeholder = "Senha" secureTextEntry/>
                </View>
            </View>
        </ScrollView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fdfdfd',
        padding: 32,
    },
    illustration:{
        width: "100%",
        height: 330,
        resizeMode: "contain",
        marginTop: 62,
    },
    title: {
        fontSize: 32,
        fontWeight: 900,
    },
    subtitle: {
        fontSize: 16,
    },
    form: {
        marginTop: 24,
        gap: 12,
    },
})
      