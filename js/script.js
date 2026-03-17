function salvarUsuario() {
    const nome = document.getElementById('nome');
    const idade = document.getElementById('idade');
    const ul = document.getElementById('lista');

    const usuarios = JSON.parse(localStorage.getItem('usuarios') || '[]');

    if (nome.value.trim() !== '') {
        usuarios.push({ 
            nome: nome.value.trim(), 
            idade: idade.value.trim() 
        });
        localStorage.setItem('usuarios', JSON.stringify(usuarios));
        
        nome.value = '';
        idade.value = '';
    }

    ul.textContent = ''; 

    usuarios.forEach(u => {
        const li = document.createElement('li');
        li.textContent = `Nome: ${u.nome}, Idade: ${u.idade}`;
        ul.appendChild(li);
    });
}

window.onload = salvarUsuario;

function limpar(){
    localStorage.clear();
    window.location.reload();
}