angular.module("Pizzaria").controller("PizzariaController", function($scope){

    $scope.titulo = "Turma DTA - 2025 | 2026 ";

    /*Lista de Pedidos*/
    $scope.cadastros = [ /*Tudo objeto {}*/
        {id:'123', nome: 'Alana', idade: 19, cor: 'Amarelo', comentario: 'Amo praia ♥'}
    ];
/*função para cadastrar pedidos */
    $scope.cadastrarPedido = function() {


         /* Edição - atualizar a lista ( não duplicar)*/
        if($scope.novoCadastro.id){ // verifica se tem id
            const index = $scope.cadastros.findIndex(p => p.id === $scope.novoCadastro.id); // localiza o indice na lista que contem o id enviado

            if( index !== -1){ // se tiver indice  altere o que tem no meu indice
                $scope.pedidos[index] = angular.copy($scope.novoCadastro); // faz a alteração ( atualiza) 
            }
        } else{


        /* exibi no console*/ 
        console.log($scope.cadastrarPessoa);
        /* copia do forms*/
        let cadastro = angular.copy($scope.novoCadastro);

        /* gera um id com a data e hora atual ( numero grande)*/
        cadastro.id = Date.now();

        /* Acrescentando um parâmetro para receber o valor do HTML e leva-lo para a lista, automatico*/
        cadastro.comentario = cadastro.comentario;

        /* pega e joga os dados do forms para a lista de pedidos*/ 
        $scope.cadastros.push(cadastro);

        /* Alterar || editar pedido*/
        $scope.novoCadastro.idade = Number($scope.novoCadastro.idade);
    }

     /* zera o forms*/
        $scope.novoCadastro = {};
}


    /* Carregar pedido no forms*/
    $scope.editarCadastro = function(cadastro){
        $scope.novoCadastro = angular.copy(cadastro);
    }


    /*Funcao para excluir pedido com uma mensagemzinha*/

    $scope.removerCadastro = function(id){

        /* aqui é somente a pergunta*/
        if(!confirm('Deseja realmete excluir seu cadastro?...')){
            return;
        }
        /* aqui é o comando de excluir*/
        angular.forEach($scope.cadastros, function (cadastro, indice) {
            if (cadastro.id == id) {
            $scope.cadastros.splice(indice, 1);
        }
    });
    
}});