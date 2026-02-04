angular.module("Pizzaria").controller("PizzariaController", function($scope){

    $scope.titulo = "Turma DTA - 2025 | 2026 Pzzaria";

    /*Lista de Pedidos*/
    $scope.pedidos = [
        {id:'123', mesa: 1, quantidade: 2, sabor: 'Calabresa'},
        {id:'456', mesa: 2, quantidade: 3, sabor: 'Prestigio'},
        {id:'789', mesa: 3, quantidade: 1, sabor: 'Quatro queijos'}
    ];
/*função para cadastrar pedidos */
    $scope.cadastrarPedido = function() {

        /* exibi no console*/ 
        console.log($scope.cadastrarPedido);
        /* copia do forms*/
        let pedido = angular.copy($scope.novoPedido);
        /* gera um id*/
        pedido.id = Date.now();
        /* pega e joga os dados do forms para a lista de pedidos*/
        $scope.pedidos.push(pedido);
        /* zera o forms*/
        $scope.novoPedido = {};
    }

    /*Funcao para excluir*/
    $scope.removerPedido = function(id){
        alert(`Excluindo o pedido com id: ${id}`);

        angular.forEach($scope.pedidos, function(pedido, indice){
            /* sempre na função coloque console.log*/
            
            if(pedido.id == id){
                $scope.pedidos.splice(indice, 1);
            }
        })
    }
});