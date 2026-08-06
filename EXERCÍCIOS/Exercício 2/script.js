function carregar() {
    var msg = document.getElementById("msg");
    var img = document.getElementById("img");
    var corpo = document.getElementById("corpo");
    var data = new Date();
    var hora = data.getHours();
    msg.innerHTML = `Agora são ${hora} horas`;

    if (hora >= 0 && hora < 12) {
        //dia
        img.src = "imgs/manha.jpg";
        corpo.style.backgroundColor = "#EAC864";
    } else if (hora >= 12 && hora < 18) {
        //tarde
        img.src = "imgs/tarde.jpg";
        corpo.style.backgroundColor = "orange";
    } else {
        //noite
        img.src = "imgs/noite.jpg";
        corpo.style.backgroundColor = "#011129";
    }
}