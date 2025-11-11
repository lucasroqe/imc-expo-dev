import React, { useState } from "react";
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  StyleSheet, 
  ScrollView,
  Alert 
} from "react-native";

export default function App() {
  const [peso, setPeso] = useState<string>("");
  const [altura, setAltura] = useState<string>("");
  const [imc, setImc] = useState<number | null>(null);
  const [classificacao, setClassificacao] = useState<string>("");
  const [cor, setCor] = useState<string>("#000");

  function filtrarNumero(texto: string): string {
    return texto.replace(/[^0-9.,]/g, "").replace(",", ".");
  }

  function classificarIMC(valor: number): { texto: string; cor: string } {
    if (valor < 18.5) {
      return { 
        texto: "Abaixo do Peso", 
        cor: "#FFB347",
      };
    } else if (valor < 25) {
      return { 
        texto: "Peso Normal", 
        cor: "#2ECC71",
      };
    } else if (valor < 30) {
      return { 
        texto: "Sobrepeso", 
        cor: "#F39C12",
      };
    } else if (valor < 35) {
      return { 
        texto: "Obesidade Grau I", 
        cor: "#FF6B6B",
      };
    } else if (valor < 40) {
      return { 
        texto: "Obesidade Grau II (Severa)", 
        cor: "#E74C3C",
      };
    } else {
      return { 
        texto: "Obesidade Grau III (Mórbida)", 
        cor: "#C0392B",
      };
    }
  }

  function validarEntradas(): boolean {
    const pesoNum = Number(peso);
    const alturaNum = Number(altura);

    if (!peso || !altura) {
      Alert.alert("Atenção", "Preencha todos os campos");
      return false;
    }

    if (isNaN(pesoNum) || isNaN(alturaNum)) {
      Alert.alert("Erro", "Digite apenas números válidos");
      return false;
    }

    if (pesoNum <= 0 || alturaNum <= 0) {
      Alert.alert("Erro", "Peso e altura devem ser maiores que zero");
      return false;
    }

    if (alturaNum > 3) {
      Alert.alert("Atenção", "A altura deve ser informada em metros (ex: 1.75)");
      return false;
    }

    return true;
  }

  function calcular(): void {
    if (!validarEntradas()) return;

    const pesoNum = Number(peso);
    const alturaNum = Number(altura);

    const valorIMC = pesoNum / (alturaNum * alturaNum);
    setImc(Number(valorIMC.toFixed(2)));

    const resultado = classificarIMC(valorIMC);
    setClassificacao(resultado.texto);
    setCor(resultado.cor);
  }

  function limpar(): void {
    setPeso("");
    setAltura("");
    setImc(null);
    setClassificacao("");
    setCor("#000");
  }

  return (
    <ScrollView style={styles.scrollView}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.titulo}>Calculadora de IMC</Text>
          <Text style={styles.subtitulo}>Índice de Massa Corporal</Text>
        </View>

        <View style={styles.formCard}>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Peso (kg)</Text>
            <TextInput
              style={styles.input}
              placeholder="Ex: 70"
              placeholderTextColor="#999"
              keyboardType="decimal-pad"
              value={peso}
              onChangeText={(texto) => setPeso(filtrarNumero(texto))}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Altura (m)</Text>
            <TextInput
              style={styles.input}
              placeholder="Ex: 1.75"
              placeholderTextColor="#999"
              keyboardType="decimal-pad"
              value={altura}
              onChangeText={(texto) => setAltura(filtrarNumero(texto))}
            />
          </View>

          <TouchableOpacity style={styles.botaoCalcular} onPress={calcular}>
            <Text style={styles.textoBotaoCalcular}>Calcular IMC</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.botaoLimpar} onPress={limpar}>
            <Text style={styles.textoBotaoLimpar}>Limpar Dados</Text>
          </TouchableOpacity>
        </View>

        {imc !== null && (
          <View style={styles.resultadoCard}>
            <Text style={styles.labelResultado}>Seu IMC</Text>
            <Text style={styles.valorIMC}>{imc}</Text>
            
            <View style={[styles.badgeClassificacao, { backgroundColor: cor }]}>
              <Text style={styles.textoClassificacao}>{classificacao}</Text>
            </View>
            

            <View style={styles.divider} />
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
    backgroundColor: "#F0F3F8",
  },
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 60,
  },
  header: {
    alignItems: "center",
    marginBottom: 35,
  },
  titulo: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#1A1A2E",
    marginBottom: 8,
  },
  subtitulo: {
    fontSize: 15,
    color: "#6B7280",
    letterSpacing: 0.5,
  },
  formCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 25,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 4,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 15,
    fontWeight: "600",
    color: "#374151",
    marginBottom: 10,
    marginLeft: 5,
  },
  input: {
    backgroundColor: "#F9FAFB",
    borderWidth: 2,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    padding: 16,
    fontSize: 17,
    color: "#1F2937",
  },
  botaoCalcular: {
    backgroundColor: "#3B82F6",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 6,
  },
  textoBotaoCalcular: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
  botaoLimpar: {
    backgroundColor: "#F3F4F6",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 12,
  },
  textoBotaoLimpar: {
    color: "#6B7280",
    fontSize: 16,
    fontWeight: "600",
  },
  resultadoCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 30,
    alignItems: "center",
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 4,
  },
  labelResultado: {
    fontSize: 16,
    color: "#9CA3AF",
    marginBottom: 8,
  },
  valorIMC: {
    fontSize: 68,
    fontWeight: "bold",
    color: "#1F2937",
    marginBottom: 20,
  },
  badgeClassificacao: {
    paddingVertical: 10,
    paddingHorizontal: 24,
    borderRadius: 20,
    marginBottom: 15,
  },
  textoClassificacao: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "bold",
  },

  divider: {
    width: "100%",
    height: 1,
    backgroundColor: "#E5E7EB",
    marginBottom: 20,
  },
  tituloTabela: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#374151",
    marginBottom: 15,
    textAlign: "center",
  },
  linhaTabela: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  indicadorCor: {
    width: 18,
    height: 18,
    borderRadius: 4,
    marginRight: 12,
  },
  textoTabela: {
    fontSize: 13,
    color: "#4B5563",
  },
  rodape: {
    padding: 20,
    alignItems: "center",
  },
  textoRodape: {
    fontSize: 12,
    color: "#9CA3AF",
    textAlign: "center",
    fontStyle: "italic",
    lineHeight: 18,
  },
});