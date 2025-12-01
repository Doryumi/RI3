
// Desenvolver um script que possa criar objetos dos tipos empresa, cliente, telefone e endereço   
// O CPF de um cliente e o CNPJ de uma empresa não podem mudar depois de sua criação. Portanto, devem ser privados   
// Cliente pode ter uma lista de telefones, que pode crescer ou diminuir   
// deverão existir métodos construtores para cada tipo de objeto   
// para cada atributo privado deverão existir métodos get   
// para cada atributo deverão existir métodos que permitam recuperar o valor do atributo em caixa alta e baixa   
// crie uma empresa e atribua um endereço e pelo menos dois telefones  
// crie cinco clientes, cada um com seu endereco e dois telefones. eles devem ser colocados dentro do conjunto de clientes da empresa   
// por fim seu script deve ser capaz de gerar uma descricao da empresa e de seus clientes   
  
class Cliente {   
    #cpf   
    nome   
    endereco   
    constructor(nome, cpf, endereco){   
        this.nome = nome   
        this.endereco = endereco   
        this.telefones = new Set()   
        this.#cpf = cpf   
    }   
      
    // get para atributo privado  
    get pegarCPF(){   
        return this.#cpf   
    }  
  
    // get e set para atributo publico 
    get pegarNome() {  
        return this.nome  
    } 
 
    set definirNome(novoNome){  
        this.nome = novoNome  
    }  
  
    // get para retornar atributo em caixa alta e baixa  
    get nomeU() {  
        return this.nome.toUpperCase()  
    }  
  
    get nomeL() {  
        return this.nome.toLowerCase()  
    }  
  
    adicionarTelefone(telefone) {  
        this.telefones.add(telefone)  
    }  
}   
   
class Telefone {   
    ddd   
    numero   
    constructor(ddd, numero) {   
        this.ddd = ddd   
        this.numero = numero   
    }   
  
    // get e set para atributo publico 
  
    get pegarDdd(){  
        return this.ddd  
    } 
 
    set definirDdd(novoDdd){  
        this.ddd = novoDdd  
    }  
  
    get pegarNumero (){  
        return this.numero 
    } 
 
    set definirNumero(novoNum){  
        this.numero = novoNum  
    }  
}   
   
class Endereco{   
    estado   
    cidade   
    rua   
    numero   
    constructor(estado, cidade, rua, numero){   
        this.estado = estado   
        this.cidade = cidade   
        this.rua = rua   
        this.numero = numero   
    }   
  
    get pegarEstado(){ 
        return this.estado 
    } 
 
    set definirEstado(novoEstado){  
        this.estado = novoEstado  
    }  
  
    get pegarCidade(){ 

        return this.cidade 

    } 
 
    set definirCidade(novoCidade){  
        this.cidade = novoCidade  
    }  
     
    get pegarRua(){ 
        return this.rua 
    } 
 
    set definirRua(novoRua){  
        this.rua = novoRua  
    }  
  
    get pegarNumero (){ 
        return this.numero 
    } 
    set definirNumero(novoNum){  
        this.numero = novoNum  
    }  

    // get para retornar atributo em caixa alta e baixa  
    get estadoU() {  
        return this.estado.toUpperCase()  
    }  
  
    get estadoL() {  
        return this.estado.toLowerCase()  
    }  
    get cidadeU() {  
        return this.cidade.toUpperCase()  
    }  
  
    get cidadeL() {  
        return this.cidade.toLowerCase()  
    }  
    get ruaU() {  
        return this.rua.toUpperCase()  
    }  
  
    get ruaL() {  
        return this.rua.toLowerCase()  
    }
}

class Empresa {  
    #cnpj   
    razaoSocial      
    nomeFantasia  
    endereco 

    constructor(razaoSocial, nomeFantasia, cnpj, endereco) {  
        this.endereco = endereco  
        this.nomeFantasia = nomeFantasia  
        this.razaoSocial = razaoSocial  
        this.#cnpj = cnpj  
        this.clientes = new Set()  
        this.telefones = new Set()  
    }  

    get pegarCnpj(){  
        return this.#cnpj  
    }  
    
    set definirRazaoSocial(novoRazaoSocial){ 
        this.razaoSocial = novoRazaoSocial 
    } 
    
    set definirNomeFantasia(novoNomeFantasia){ 
        this.nomeFantasia = novoNomeFantasia 
    } 
     
    get nomeFantasiaU() { 
        return this.nomeFantasia.toUpperCase() 
    } 
    
    get nomeFantasiaL() { 
        return this.nomeFantasia.toLowerCase() 
    } 

    get razaoSocialU() { 
        return this.razaoSocial.toUpperCase() 
    } 

    get razaoSocialL() { 
        return this.razaoSocial.toLowerCase() 
    }     
    
    adicionarTelefone(telefone) { 
        this.telefones.add(telefone) 
    } 
    
    adicionarCliente(cliente) { 
        this.clientes.add(cliente) 
    } 

    detalhe() {
        let descricao = `Razão social: ${this.razaoSocial}\nNome fantasia: ${this.nomeFantasia}\nCNPJ: ${this.pegarCnpj}\n`
 
        descricao += `Endereço da empresa: ${this.endereco.estado}, ${this.endereco.cidade}, ${this.endereco.rua}, ${this.endereco.numero}\n`

        descricao += "Telefones da empresa:\n"
        this.telefones.forEach(telefone => {
            descricao += `DDD: ${telefone.ddd} Número: ${telefone.numero}\n`
        })

        descricao += "\nClientes:\n"
        this.clientes.forEach(cliente => {
            descricao += `Nome: ${cliente.pegarNome}\n`
    
            descricao += `Endereço: ${cliente.endereco.estado}, ${cliente.endereco.cidade}, ${cliente.endereco.rua}, ${cliente.endereco.numero}\n`
    
            cliente.telefones.forEach(telefone => {
                descricao += `DDD: ${telefone.ddd} Número: ${telefone.numero}\n`
            })
    
            descricao += "\n"
        })
    
        return descricao
    }
}

// Razao Social: ABC LTDA   
// Nome fantasia: Mercado Online   
// ------------------------------   
// Nome: João   
// Estado: SP Cidade: São José dos Campos rua: Av Andromeda numero: 899   
// ddd: 99 numero: 9399939   
// ddd: 99 numero: 9399939   
 
// criando enderecos para os clientes  
let enderecoCli1 = new Endereco('SP', 'São José dos Campos', 'Rua Ametista', 102)   
let enderecoCli2 = new Endereco('SP', 'Caraguatatuba', 'Rua Quartzo', 102)   
let enderecoCli3 = new Endereco('SP', 'Jacareí', 'Rua Safira', 102)   
let enderecoCli4 = new Endereco('SP', 'Caçapava', 'Rua Diamante', 102)   
let enderecoCli5 = new Endereco('SP', 'Taubaté', 'Rua Rubi', 102)   
  
// criando dois telefones para os clientes  
let num1Cli1 = new Telefone(24, 889865882)  
let num2Cli1 = new Telefone(24, 896359684)  
let num1Cli2 = new Telefone(14, 634864654)  
let num2Cli2 = new Telefone(14, 485687385)  
let num1Cli3 = new Telefone(85, 253545345)  
let num2Cli3 = new Telefone(85, 145866453)  
let num1Cli4 = new Telefone(35, 453873543)  
let num2Cli4 = new Telefone(35, 485645343)  
let num1Cli5 = new Telefone(46, 658493542)  
let num2Cli5 = new Telefone(46, 859347894)  
  
// criando os clientes  
let cli1 = new Cliente('João', 12345678910, enderecoCli1)  
let cli2 = new Cliente('Fernanda', 4589657810, enderecoCli2)  
let cli3 = new Cliente('Cleber', 96325872569, enderecoCli3)  
let cli4 = new Cliente('Marcos', 78965896541, enderecoCli4)  
let cli5 = new Cliente('Melissa', 82658965284, enderecoCli5)  
  
//adicionando telefones à lista do cliente  
cli1.adicionarTelefone(num1Cli1)  
cli1.adicionarTelefone(num2Cli1)  
 
cli2.adicionarTelefone(num1Cli2)  
cli2.adicionarTelefone(num2Cli2)  
 
cli3.adicionarTelefone(num1Cli3)  
cli3.adicionarTelefone(num2Cli3)  
  
cli4.adicionarTelefone(num1Cli4)  
cli4.adicionarTelefone(num2Cli4)  
  
cli5.adicionarTelefone(num1Cli5)  
cli5.adicionarTelefone(num2Cli5)  
  
  
//criando endereço para a empresa  
let enderecoEmp1 = new Endereco('SP', 'São Paulo', 'Rua Esmeralda', 102)   
  
//criando dois telefones para a empresa  
let num1Emp1 = new Telefone(24, 889865882)  
let num2Emp1 = new Telefone(24, 896359684)  
let emp1 = new Empresa('ABC LTDA', 'Mercado Online', '9999999999', enderecoEmp1)  
  
//adicionando telefones à lista da empresa  
emp1.adicionarTelefone(num1Emp1)  
emp1.adicionarTelefone(num2Emp1)  
  
//adicionando clientes à lista da empresa  
emp1.adicionarCliente(cli1)  
emp1.adicionarCliente(cli2)  
emp1.adicionarCliente(cli3)  
emp1.adicionarCliente(cli4)  
emp1.adicionarCliente(cli5)  
  
console.log(emp1.detalhe())  
  
// Razao Social: ABC LTDA   
// Nome fantasia: Mercado Online   
// ------------------------------   
// Nome: João   
// Estado: SP Cidade: São José dos Campos rua: Av Andromeda numero: 899   
// ddd: 99 numero: 9399939   
// ddd: 99 numero: 9399939   
//   
// Nome: João   
// Estado: SP Cidade: São José dos Campos rua: Av Andromeda numero: 899   
// ddd: 99 numero: 9399939   
// ddd: 99 numero: 9399939   
