// Configuração do Firebase para a sincronização com login do Google.
// Estes valores são públicos (identificam o projeto, não dão acesso aos dados);
// quem protege a coleção são as regras do Firestore, que só deixam cada pessoa
// ler e gravar os próprios discos.
window.FIREBASE_CONFIG = {
  apiKey: 'AIzaSyA_Zz1MhO-nLUnkKDobCZflTMsw_YQdtUE',
  authDomain: 'meus-vinis.firebaseapp.com',
  projectId: 'meus-vinis',
  storageBucket: 'meus-vinis.firebasestorage.app',
  messagingSenderId: '804883840033',
  // Login do Google no app instalado no iPhone (ID público do cliente web do Firebase)
  googleClientId: '804883840033-ti98asv5sv3k4pd6k6k3lg3u42qonm1l.apps.googleusercontent.com',
  appId: '1:804883840033:web:550fcd5dd9744f4ebcb760'
};
