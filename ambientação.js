function gerar() {
        const numero = document.getElementById("informação").value;
        let resultado = document.getElementById("resultado");

        if (numero === "") {
          window.alert("Escreva todas as informações");
        } else {
          let informação = Number(numero);

          for (let c = 1; c <= 20; c++) {
            let produto = informação * c;
            resultado.value += `${informação} * ${c} = ${produto}\n`;
          }
        }
      }