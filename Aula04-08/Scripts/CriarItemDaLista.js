//Exporta a constante "inputItem" para que ela possa ser usada em outros arquivod JavaScript.
//Essa constante está ligada ao elemento HTML com o id "input-item" (geralmente com um <Kinput>)
export const inputItem = document.getElementById("input-item");
//exporta a função "criarItemDaLista", que será usada para criar um novo item na lista de compras.
export function CriarItemDaLista(){
    //Verifica se o campo de entrada está vazio (ou seja, se o usuário não digitou nada).

    if(inputItem.value === ""){
        alert("por favor, insira um item");
        return;
    }
    //Criar um elementoHTML <li> (lista item), que representará um item da lista.
    const itemDaLista = document.createElement('li')
    //cria uma <div> que servirá como um contaider para o conteúdo do item.
    const contaiderItemDaLista= document.createElement('div')
    contaiderItemDaLista.classList.add('lista-item-container')
    const nomeItem = document.createElement("p")

    nomeItem.innerText = inputItem.value;
    contaiderItemDaLista.appendChild(nomeItem);
    itemDaLista.appendChild(contaiderItemDaLista);
    return itemDaLista;
}