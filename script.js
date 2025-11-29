// Elementos do DOM
const loginContainer = document.getElementById('loginContainer');
const registerContainer = document.getElementById('registerContainer');
const btnRegister = document.getElementById('btnRegister');
const btnBackLogin = document.getElementById('btnBackLogin');

// Função para mostrar tela de registro
btnRegister.addEventListener('click', (e) => {
    e.preventDefault();
    
    // Remove classe hidden da tela de registro
    registerContainer.classList.remove('hidden');
    registerContainer.classList.add('fade-in');
    
    // Adiciona animação de saída na tela de login
    loginContainer.classList.add('fade-out');
    
    // Remove a tela de login do DOM após a animação
    setTimeout(() => {
        loginContainer.classList.add('hidden');
        loginContainer.classList.remove('fade-out');
    }, 600);
});

// Função para voltar à tela de login
btnBackLogin.addEventListener('click', (e) => {
    e.preventDefault();
    
    // Remove classe hidden da tela de login
    loginContainer.classList.remove('hidden');
    loginContainer.classList.add('fade-in');
    
    // Adiciona animação de saída na tela de registro
    registerContainer.classList.add('fade-out');
    
    // Remove a tela de registro do DOM após a animação
    setTimeout(() => {
        registerContainer.classList.add('hidden');
        registerContainer.classList.remove('fade-out');
    }, 600);
});

// Validação de formulário de registro
const formRegister = document.querySelector('#registerContainer .form-login').parentElement;
const btnSubmitRegister = document.querySelector('#registerContainer .btn button');

btnSubmitRegister.addEventListener('click', (e) => {
    e.preventDefault();
    
    const fullname = document.getElementById('fullname').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('passwordRegister').value;
    const passwordConfirm = document.getElementById('passwordConfirm').value;
    
    if (!fullname || !email || !password || !passwordConfirm) {
        alert('Por favor, preencha todos os campos!');
        return;
    }
    
    if (password !== passwordConfirm) {
        alert('As senhas não conferem!');
        return;
    }
    
    if (password.length < 6) {
        alert('A senha deve ter no mínimo 6 caracteres!');
        return;
    }
    
    alert(`Conta criada com sucesso!\nBem-vindo, ${fullname}!`);
    
    // Limpar formulário
    document.getElementById('fullname').value = '';
    document.getElementById('email').value = '';
    document.getElementById('passwordRegister').value = '';
    document.getElementById('passwordConfirm').value = '';
});

// Validação de formulário de login
const btnSubmitLogin = document.querySelector('#loginContainer .btn button');

btnSubmitLogin.addEventListener('click', (e) => {
    e.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    if (!username || !password) {
        alert('Por favor, preencha todos os campos!');
        return;
    }
    
    alert(`Login realizado com sucesso!\nBem-vindo, ${username}!`);
    
    // Limpar formulário
    document.getElementById('username').value = '';
    document.getElementById('password').value = '';
});
