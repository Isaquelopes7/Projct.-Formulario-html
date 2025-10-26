function Cadastrar(){
   let nome = document.getElementById('nm')
   let sbn = document.getElementById('sbn')
   let dtn = document.getElementById('dtn')
   //let esc = document.getElementById('EC')  
   let tlf = document.getElementById('tlf')
   let eml = document.getElementById('eml')
   let sn = document.getElementById('snh')

   /*// CheckBox das linguas-            // * Não funcionou *
   let linguas = document.getElementsByName("ling")
   let opcaoSelecionada = false

   for(let i = 0 ; i < linguas.length; i++){
      if(linguas[i].checked){
         opcaoSelecionada = true
         break
      }
   }*/


   if(String(nome.value) == '' || String(sbn.value) == '' || Number(tlf.value) == '' ||  String(eml.value) == '' || Number(sn.value) == '' || dtn.value == ''){

    alert('Preencha os campos obrigatórios!')
   } else{
        alert('Cadastrado concluído!')
   }
}