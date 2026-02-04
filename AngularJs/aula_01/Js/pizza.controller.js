/* 
Controle para linkar no modulo pizza
Dentro do modulo Pizzaria temos o controle "PizzariaController"

Controller: é uma função que serve como parte da lógica da aplicação.
*/

angular.module("Pizzaria").controller("PizzariaController", function($scope){

    $scope.titulo = "Turma DTA 2025 - 2026";
    $scope.aluno = "Alana Maquedá";

    /*variavel dinamica */
    $scope.name = $scope.name;

    /* Declaração da lista de sabores*/
    $scope.pedido = [
        'Pizza de Calabresa',
        'Batata Frita',
        'Coxinha de Bacon',
        'Flocos Ice cream'
    ];

    $scope.send = function (valor){
        $scope.pedido.push(valor) /*sempre o ultimo indice do Array*/
    }
});