const dataForm = document.getElementById("contact-form");

const notification = document.getElementById("notification")

dataForm.addEventListener("submit", function(event) {
    //impedir o envio padrao

    event.preventDefault();



    //obter os campos
    const name = document.
    getElementById("name").value;

    const email = document.
    getElementById("email").value;

    const message = document.
    getElementById("message").value;

    

    //validacao
    if (name && email && message ){

         //logica pra enviar para um servidor

         //notificacao de sucesso
         notification.textContent = "Mensagem enviada com sucesso!"



         //limpar formulário após envio

        dataForm.reset();

         
    } else {

        //notificacao de sucesso
        notification.textContent = "Por favor, preencha todos os campos"
        dataForm.reset();
    }
       


})