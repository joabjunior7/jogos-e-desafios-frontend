export function valida(input) {
    const tipoDeInput = input.dataset.tipo;

    if (validadores[tipoDeInput]) {
        validadores[tipoDeInput](input);
    }

    atualizaStatusVisual(input);
}

function atualizaStatusVisual(input) {
    const tipoDeInput = input.dataset.tipo;
    if (input.validity.valid) {
        input.parentElement.classList.remove("input-container--invalido");
        input.parentElement.querySelector(".input-mensagem-erro").innerHTML = "";
    } else {
        input.parentElement.classList.add("input-container--invalido");
        input.parentElement.querySelector(".input-mensagem-erro").innerHTML = mostraMensagemDeErro(tipoDeInput, input);
    }
}

const tiposDeErro = [
    "valueMissing",
    "typeMismatch",
    "patternMismatch",
    "customError"
];

const mensagensDeErro = {
    nome: {
        valueMissing: "O campo nome não pode estar vazio."
    },
    email: {
        valueMissing: "O campo de email não pode estar vazio.",
        typeMismatch: "O email digitado não é válido."
    },
    senha: {
        valueMissing: "O campo de senha não pode estar vazio.",
        patternMismatch: "A senha deve conter entre 6 a 12 caracteres, com ao menos uma letra maiúscula, um número e sem símbolos."
    },
    dataNascimento: {
        valueMissing: "O campo de data de nascimento não pode estar vazio.",
        customError: "Você deve ser maior de 18 anos para se cadastrar."
    },
    cpf: {
        valueMissing: "O campo de CPF não pode estar vazio.",
        customError: "O CPF digitado não é válido."
    },
    cep: {
        valueMissing: "O campo de CEP não pode estar vazio.",
        patternMismatch: "O CEP digitado não é válido.",
        customError: "Não foi possível buscar o CEP digitado."
    },
    logradouro: {
        valueMissing: "O campo de logradouro não pode estar vazio."
    },
    cidade: {
        valueMissing: "O campo de cidade não pode estar vazio."
    },
    estado: {
        valueMissing: "O campo de estado não pode estar vazio."
    },
    preco: {
        valueMissing: "O campo de preço não pode estar vazio."
    },
    descricao: {
        valueMissing: "O campo de descrição não pode estar vazio."
    }
};

const validadores = {
    dataNascimento: (input) => validaDataNascimento(input),
    cpf: (input) => validaCPF(input),
    cep: (input) => recuperarCEP(input)
};

function mostraMensagemDeErro(tipoDeInput, input) {
    let mensagem = "";
    tiposDeErro.forEach((erro) => {
        if (input.validity[erro]) {
            if (mensagensDeErro[tipoDeInput] && mensagensDeErro[tipoDeInput][erro]) {
                mensagem = mensagensDeErro[tipoDeInput][erro];
            } else {
                mensagem = "Este campo contém um valor inválido.";
            }
        }
    });
    return mensagem;
}

// 1. Validação de Data de Nascimento (Maior de 18 anos)
function validaDataNascimento(input) {
    const dataRecebida = new Date(input.value);
    let mensagem = "";

    if (!maiorQue18(dataRecebida)) {
        mensagem = "Você precisa ter mais que 18 anos.";
    }

    input.setCustomValidity(mensagem);
}

function maiorQue18(data) {
    const dataAtual = new Date();
    const dataMais18 = new Date(
        data.getUTCFullYear() + 18,
        data.getUTCMonth(),
        data.getUTCDate()
    );

    return dataMais18 <= dataAtual;
}

// 2. Validação Algorítmica Completa de CPF
function validaCPF(input) {
    const cpfFormatado = input.value.replace(/\D/g, "");
    let mensagem = "";

    if (!checaCPFRepetido(cpfFormatado) || !checaEstruturaCPF(cpfFormatado)) {
        mensagem = "O CPF digitado não é válido.";
    }

    input.setCustomValidity(mensagem);
}

function checaCPFRepetido(cpf) {
    const valoresRepetidos = [
        "00000000000",
        "11111111111",
        "22222222222",
        "33333333333",
        "44444444444",
        "55555555555",
        "66666666666",
        "77777777777",
        "88888888888",
        "99999999999"
    ];
    return !valoresRepetidos.includes(cpf);
}

function checaEstruturaCPF(cpf) {
    if (cpf.length !== 11) return false;

    const multiplicadorPrimeiroDigito = 10;
    const multiplicadorSegundoDigito = 11;

    return (
        checaDigitoVerificador(cpf, multiplicadorPrimeiroDigito) &&
        checaDigitoVerificador(cpf, multiplicadorSegundoDigito)
    );
}

function checaDigitoVerificador(cpf, multiplicador) {
    let soma = 0;
    let contador = 0;

    for (let tamanho = multiplicador; tamanho > 1; tamanho--) {
        soma += parseInt(cpf[contador]) * tamanho;
        contador++;
    }

    let resto = (soma * 10) % 11;
    if (resto === 10 || resto === 11) resto = 0;

    return resto === parseInt(cpf[multiplicador - 1]);
}

// 3. Consulta de CEP via API ViaCEP
function recuperarCEP(input) {
    const cep = input.value.replace(/\D/g, "");
    const url = `https://viacep.com.br/ws/${cep}/json/`;
    const options = {
        method: "GET",
        mode: "cors",
        headers: {
            "content-type": "application/json;charset=utf-8"
        }
    };

    if (!input.validity.patternMismatch && !input.validity.valueMissing) {
        fetch(url, options)
            .then((response) => response.json())
            .then((data) => {
                if (data.erro) {
                    input.setCustomValidity("Não foi possível buscar o CEP digitado.");
                    atualizaStatusVisual(input);
                    return;
                }
                input.setCustomValidity("");
                preencheCamposComCEP(data);
                atualizaStatusVisual(input);
            })
            .catch(() => {
                input.setCustomValidity("Não foi possível buscar o CEP digitado.");
                atualizaStatusVisual(input);
            });
    }
}

function preencheCamposComCEP(data) {
    const logradouro = document.querySelector('[data-tipo="logradouro"]');
    const cidade = document.querySelector('[data-tipo="cidade"]');
    const estado = document.querySelector('[data-tipo="estado"]');

    if (logradouro) logradouro.value = data.logradouro || "";
    if (cidade) cidade.value = data.localidade || "";
    if (estado) estado.value = data.uf || "";
}
