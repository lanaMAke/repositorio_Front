angular.module("Pizzaria").controller("PizzariaController", function($scope){

    $scope.titulo = "Turma DTA - 2025 | 2026 Pzzaria";

    /*Lista de Pedidos*/
    $scope.pedidos = [ /*Tudo objeto {}*/
        {id:'123', mesa: 1, quantidade: 2, sabor: 'Calabresa'},
        {id:'456', mesa: 2, quantidade: 3, sabor: 'Prestigio'},
        {id:'789', mesa: 3, quantidade: 1, sabor: 'Quatro queijos'}
    ];
/*função para cadastrar pedidos */
    $scope.cadastrarPedido = function() {


         /* Edição - atualizar a lista ( não duplicar)*/
        if($scope.novoPedido.id){ // verifica se tem id
            const index = $scope.pedidos.findIndex(p => p.id === $scope.novoPedido.id); // localiza o indice na lista que contem o id enviado

            if( index !== -1){ // se tiver indice  altere o que tem no meu indice
                $scope.pedidos[index] = angular.copy($scope.novoPedido); // faz a alteração ( atualiza) 
            }
        } else{


        /* exibi no console*/ 
        console.log($scope.cadastrarPedido);
        /* copia do forms*/
        let pedido = angular.copy($scope.novoPedido);

        /* gera um id com a data e hora atual ( numero grande)*/
        pedido.id = Date.now();

        /* Acrescentando um parâmetro para receber o valor do HTML e leva-lo para a lista, automatico*/
        pedido.valor = novoPedido.valor;

        /* pega e joga os dados do forms para a lista de pedidos*/ 
        $scope.pedidos.push(pedido);

        /* Alterar || editar pedido*/
        $scope.novoPedido.mesa = Number($scope.novoPedido.mesa);
        $scope.novoPedido.quantidade = Number($scope.novoPedido.quantidade);
    }

     /* zera o forms*/
        $scope.novoPedido = {};
}


    /* Carregar pedido no forms*/
    $scope.editarPedido = function(pedido){
        $scope.novoPedido = angular.copy(pedido);
    }


    /*Funcao para excluir pedido com uma mensagemzinha*/

    $scope.removerPedido = function(id){

        /* aqui é somente a pergunta*/
        if(!confirm('Deseja realmete excluir seu pedido?')){
            return;
        }
        /* aqui é o comando de excluir*/
        angular.forEach($scope.pedidos, function (pedido, indice) {
            if (pedido.id == id) {
            $scope.pedidos.splice(indice, 1);
        }
    });
    
}});