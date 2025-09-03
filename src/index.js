if('serviceWorker' in  navigator){
    navigator.serviceWorker.register("sw.js").then(registration => {
        console.log("SW registrado");
        console.log(registration);
    }).catch(error=>{
        console.log("Falha no SW");
        console.log(error);
    })
}else{
    console.log("não suportado");
    
}