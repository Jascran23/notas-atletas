let atletas = [
 {
   nome: "Cesar Abascal",
   notas: [10, 9.34, 8.42, 10, 7.88]
 },
 {
   nome: "Fernando Puntel",
   notas:  [8, 10, 10, 7, 9.33]
 },
 {
   nome: "Daiane Jelinsky",
   notas: [7, 10, 9.5, 9.5, 8]
 },
 {
   nome: "Bruno Castro",
   notas: [10, 10, 10, 9, 9.5]
 }
];



function calcularMedia (atletas){
    
    atletas.forEach((atleta) => {
        
        let ordenada = atleta.notas.sort();
        let notasOrdenadas = atleta.notas.sort((a,b) => a - b).slice(1,4);
        let index = notasOrdenadas.length;
        let somaNotas = notasOrdenadas.reduce((acc,next) => acc + next);
        let media = somaNotas / index;


        console.log(`
            Atleta: ${atleta.nome}
            Notas Obtidas: ${ordenada} 
            Média Válida: ${media}
            `);
    });
      
   
};

calcularMedia(atletas);