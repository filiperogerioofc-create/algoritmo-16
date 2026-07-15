const container = document.getElementById('resultado');


container.innerHTML = " contagem...";


setTimeout(() => {

    container.innerHTML = "";


    for (let i = 10; i <= 100; i += 10) {
        container.innerHTML += i + "<br>";
    }
}, 2000);