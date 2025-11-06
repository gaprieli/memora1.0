import conexao from '../config/conexao.js'

const Lembranca = conexao.Schema({
    nome: {type:String, required:true}
})

export default conexao.model('Lembranca',Lembranca)