function generateNumber(){

    const min = Math.ceil(Number(document.querySelector(".input-in").value));
    const max = Math.floor(Number(document.querySelector(".input-e").value));

    const result = Math.floor(Math.random() * (max - min + 1) + min); // The maximum is inclusive and the minimum is inclusive
    
    
    alert(result)

}

