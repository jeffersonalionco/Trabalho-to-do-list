import { StatusBar } from 'expo-status-bar';
import React, { useState, useEffect } from 'react';
import { Alert, Keyboard, Dimensions, Pressable, StyleSheet, Modal, Text, TextInput, View, ScrollView } from 'react-native';
import { Checkbox } from 'expo-checkbox';
import { MaterialIcons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import EmojiChooser from 'react-native-emoji-chooser'
import { DateTimeFormat } from '@formatjs/intl-datetimeformat';
const alturaMaxModal = Dimensions.get('window').height * 0.4;


export default function App() {


  const [nome, setNome] = useState()
  const [emoji, setEmoji] = useState("🍎")
  const [mostrarPicker, setMostrarPicker] = useState(false)
  const [open, setOpen] = useState(false)
  const [categoria, setCategoria] = useState()
  const [carregado, setCarregado] = useState(false)
  const [tarefas, setTarefas] = useState([
    { id: 1, nomeTarefa: "Teste", status: false, categoria: "Financeiro", emogi: "🍎​" },
    { id: 3, nomeTarefa: "Teste 02", status: true, categoria: "Financeiro", emogi: "🍎​" },
  ])


  let databruta = new Date();
  let dataformatada = new Intl.DateTimeFormat('pt-BR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(databruta)


  function alertar() {
    Alert.alert(nome)
  }

  // Carregar 1x ao iniciar o aplicativo
  useEffect(() => {
    (async () => {
      try {
        const tarefas = await AsyncStorage.getItem('tarefas')

        if (tarefas) {
          setTarefas(JSON.parse(tarefas))
        }
      } catch (error) {
        console.error('Erro ao ler as tarefas:', error)
      } finally {
        setCarregado(true)
      }
    })()
  }, [])

  //Cria ou atualiza as tarefas no AsyncStorage
  useEffect(() => {
    if (!carregado) return;
    AsyncStorage.setItem('tarefas', JSON.stringify(tarefas)).catch((error) =>
      console.error('Erro ao salvar as tarefas:', error)
    );
  }, [tarefas, carregado]);

  function checked(item) {
    setTarefas((prev) =>
      prev.map((t) => (t.id === item.id ? { ...t, status: !t.status } : t))
    );
  }

  function adicionarTarefa() {
    let id = Date.now()

    let newtarefa = { id: id, nomeTarefa: nome, status: false, categoria: categoria, emogi: emoji },
      tarefas = setTarefas((prev) => [...prev, newtarefa])
    setOpen(false)
  }




  return (
    <>
      <View style={styles.telaPrincipal}>

        <View style={styles.container}>

          <View style={styles.data}>
            <Text style={styles.dataText}>{dataformatada}</Text>
          </View>



          <View style={styles.contador}>
            <Text>Completas: {tarefas.filter(t => t.status).length},  incompletas: {tarefas.filter(t => !t.status).length}</Text>
          </View>

        </View>



        <View style={styles.incompletasView}>



          <Text style={styles.titulos}>Incompletas</Text>


          <ScrollView>
            {tarefas.filter(t => !t.status).map(item => (
              <View style={styles.itens} key={item.id}>

                <View style={styles.iten}>
                  <Checkbox
                    style={styles.checkbox}
                    value={item.status}
                    onValueChange={() => checked(item)}
                    color={item.status ? '#4630EB' : undefined}
                  />
                  <Text style={styles.itenText} className="text-4xl">{item.nomeTarefa}</Text>

                </View>
                <View style={styles.iten2}>
                  <Text className="text-4xl">{item.emogi}</Text>
                  <Text style={styles.iten2Text}>{item.categoria}</Text>
                </View>
              </View>


            ))}

          </ScrollView>

        </View>




        <View style={styles.realizadasView}>

          <Text style={styles.titulos}>Realizadas..</Text>

          <ScrollView>
            {tarefas.filter(t => t.status).map(item => (
              <View style={styles.itens} key={item.id}>

                <View style={styles.iten}>
                  <Checkbox
                    style={styles.checkbox}
                    value={item.status}
                    onValueChange={() => checked(item)}
                  />
                  <Text style={styles.itenTextRealizadas} className="text-4xl">{item.nomeTarefa}</Text>

                </View>

              </View>


            ))}
          </ScrollView>

        </View>

        <Modal
          visible={open}
          animationType='slide'
          transparent={true}

        >

          <Pressable style={styles.modal} onPress={() => { setOpen(false) }}>

            <Pressable style={styles.modal2}>
              <View style={styles.modaltarefa}>
                <Text style={styles.textoTarefa}>Nome da Tarefa</Text>

                <TextInput
                  style={styles.inputNome}
                  placeholder='Nome Tarefa'
                  value={nome}
                  onChangeText={setNome}

                />

              </View>

              <View style={styles.modalCategoriaEmogi}>

                <View style={styles.modalEmogi}>
                  <Text style={styles.textEmogi}>Emogi</Text>
                  <Pressable onPress={() => { Keyboard.dismiss(); setMostrarPicker(!mostrarPicker) }}>
                    <Text style={styles.emojiemoji}>{emoji}</Text>
                  </Pressable>

                  {
                    mostrarPicker && (
                      <View style={styles.picker} >
                        <EmojiChooser
                          mode="light"
                          columnCount={8}
                          onSelect={(emojiEcolhido) => {
                            setEmoji(emojiEcolhido);
                            setMostrarPicker(false)
                          }}
                        />

                      </View>
                    )
                  }
                </View>

                <View style={styles.modalCategoria}>
                  <Text style={styles.textCategoria}>Categoria</Text>
                  <TextInput
                    style={styles.inputCategoria}
                    value={categoria}
                    onChangeText={setCategoria}
                    placeholder='Categoria' />

                </View>

              </View>

              <Pressable style={styles.botaoCriar} onPress={adicionarTarefa}>
                <Text style={styles.textCriar}>Criar Tarefa</Text>
              </Pressable>



            </Pressable>
          </Pressable>

        </Modal>


        <Pressable style={styles.pressable} onPress={() => { setOpen(true) }}>
          <MaterialIcons name='add' size={24} color="#1bd40b" />
        </Pressable>




      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    height: '20%',
    flexDirection: 'column',
    justifyContent: 'space-between',
    padding: 10,
    backgroundColor: '#FFFFFF',
  },
  telaPrincipal: {
    flex: 1,
    backgroundColor: '#000000',
    height: '100%',
    width: '100%',
    backgroundColor: '#ffffff',
  },
  data: {
    flexDirection: 'row',
    marginTop: '20%',
    backgroundColor: '#FFFFFF',
  },
  dataText: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#000000',
  },
  contador: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
  },
  scrollView: {
    flex: 1,
    borderTopColor: '#000000',
    borderTopWidth: 1,
    paddingTop: 10,
  },
  incompletasView: {
    height: '30%',
    backgroundColor: '#FFFFFF',
  },
  realizadasView: {
    height: '40%',
    backgroundColor: '#FFFFFF',
  },
  titulos: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000000',
    marginLeft: 10,
    marginTop: 10,
    marginBottom: 10,
  },
  itens: {
    marginBottom: 10,
    padding: 10,
  },
  iten: {
    color: '#0C0C0C',
    flexDirection: 'row',
    alignItems: 'center',
    fontSize: 40,
    fontWeight: 'bold',
    color: '#000000',
  },
  itenText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0A0A0A',
  },
  itenTextRealizadas: {
    fontWeight: 'bold',
    fontSize: 18,
    color: '#C4C4C4'
  },
  iten2: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 30,
  },
  iten2Text: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#000000',
  },
  input: {
    backgroundColor: '#0a7a85',
    borderColor: '#9fce07',
    borderRadius: 5,
    borderWidth: 4,
    width: '50%'
  },
  pressable: {
    position: 'absolute',
    left: "80%",
    bottom: "10%",
    backgroundColor: '#291f1f',
    padding: 10,
    borderRadius: 100
  },
  modal: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  modal2: {
    width: '100%',
    height: '50%',
    backgroundColor: '#E4DEDE',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingTop: 20,
    paddingBottom: 50
  },

  modalCategoriaEmogi: {
    width: '100%',
    flexDirection: 'row',
  },
  modalEmogi: {
    height: '40%',
    alignItems: 'center',
    marginRight: 20,
    marginLeft: 10
  },
  textoTarefa: {
    fontSize: 18,
    fontWeight: 'bold',
    paddingLeft: 10
  },
  inputNome: {
    borderColor: '#000000',
    borderWidth: 2,
    margin: 10,
    borderRadius: 5,
  },
  textEmogi: {
    fontSize: 18,
    fontWeight: 'bold'
  },
  textCategoria: {
    fontSize: 18,
    fontWeight: 'bold'

  },
  inputCategoria: {
    borderColor: '#000000',
    borderWidth: 2,
    marginTop: 10,
    borderRadius: 5,
    width: '90%',
    height: 50,
  },
  emojiemoji: {
    textAlign: 'center',
    borderWidth: 2,
    borderRadius: 5,
    marginTop: 10,
    width: 50,
    height: 50,
    fontSize: 30,
    alignItems: 'center'
  },
  modalCategoria: {
    width: '82%'
  },
  botaoCriar: {
    marginTop: 10,
    marginLeft: 30,
    alignItems: 'center',
    width: '80%',
    height: 50,
    justifyContent: 'center',
    borderColor: '#000000',
    borderWidth: 2,
    borderRadius: 5,
    backgroundColor: '#50026C'
  },
  textCriar: {
    color: '#FDF1FF',
    textAlign: 'center',
  },
  picker: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 10,
    height: 280,
    width: 335,
    zIndex: 10,
    backgroundColor: '#FFFFFF',
    borderRadius: 5,
    borderWidth: 3,
    borderColor: '#D0D0D0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,

  },


  checkbox: {
    margin: 8,
  }
});
