function verificar() {
    var data = new Date();
    var ano = data.getFullYear();
    var fano = document.getElementById("txtano");
    var res = document.getElementById("res");

    if (fano.value.length == 0 || fano.value > ano) {
        alert("Verifique os dados e tente novamente.")
    } else {
        var fsex = document.getElementsByName("radsex");
        var idade = ano - Number(fano.value);
        var genero = "";
        var img = document.createElement("img");
        img.setAttribute("id", "foto");

        if (fsex[0].checked) {
            var genero = "Homem";
            if (idade >= 0 && idade < 11) {
                // crianca
                img.setAttribute("src", "bebe-m.jpg");
            } else if (idade < 18) {
                // jovem
                img.setAttribute("src", "jovem-m.jpg");
            } else if (idade < 60) {
                // adulto
                img.setAttribute("src", "adulto-m.jpg");
            } else {
                // idoso
                img.setAttribute("src", "idoso-m.jpg");
            }
        } else {
            var genero = "Mulher";
            if (idade >= 0 && idade < 11) {
                // crianca
                img.setAttribute("src", "bebe-f.jpg");
            } else if (idade < 18) {
                // jovem
                img.setAttribute("src", "jovem-f.jpg");
            } else if (idade < 60) {
                // adulto
                img.setAttribute("src", "adulto-f.jpg");
            } else {
                // idoso
                img.setAttribute("src", "idoso-f.jpg");
            }
        }
        res.innerHTML = `Sexo: ${genero} ---- Idade: ${idade}`
        res.appendChild(img);
    }
}