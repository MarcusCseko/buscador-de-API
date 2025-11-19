// Configuração da API
const API_URL = 'https://jsonplaceholder.typicode.com/users';

// Elementos DOM
const fetchButton = document.getElementById('fetchButton');
const spinner = document.getElementById('spinner');
const btnText = document.querySelector('.btn-text');
const resultsContainer = document.getElementById('results');
const errorMessage = document.getElementById('errorMessage');
const errorText = document.getElementById('errorText');
const statusText = document.getElementById('statusText');

// Estados da aplicação
let isLoading = false;

// Função principal para buscar dados da API
async function fetchUsers() {
    if (isLoading) return;
    
    setLoadingState(true);
    hideError();
    clearResults();
    
    try {
        statusText.textContent = 'Status: Conectando com a API...';
        
        const response = await fetch(API_URL);
        
        if (!response.ok) {
            throw new Error(`Erro HTTP: ${response.status} - ${response.statusText}`);
        }
        
        statusText.textContent = 'Status: Processando dados...';
        
        const users = await response.json();
        
        statusText.textContent = `Status: ${users.length} usuários carregados com sucesso!`;
        displayUsers(users);
        
    } catch (error) {
        console.error('Erro ao buscar dados:', error);
        showError(`Erro ao buscar os dados: ${error.message}`);
        statusText.textContent = 'Status: Erro na requisição';
    } finally {
        setLoadingState(false);
    }
}

// Função para exibir usuários na tela
function displayUsers(users) {
    if (!users || users.length === 0) {
        resultsContainer.innerHTML = '<p class="no-data">Nenhum usuário encontrado.</p>';
        return;
    }
    
    users.forEach(user => {
        const userCard = createUserCard(user);
        resultsContainer.appendChild(userCard);
    });
}

// Função para criar card de usuário
function createUserCard(user) {
    const card = document.createElement('div');
    card.className = 'user-card';
    
    card.innerHTML = `
        <h3 class="user-name">${escapeHTML(user.name)}</h3>
        <span class="user-username">@${escapeHTML(user.username)}</span>
        
        <div class="user-info">
            <i>📧</i>
            <span>${escapeHTML(user.email)}</span>
        </div>
        
        <div class="user-info">
            <i>📞</i>
            <span>${escapeHTML(user.phone)}</span>
        </div>
        
        <div class="user-info">
            <i>🌐</i>
            <span>
                <a href="http://${escapeHTML(user.website)}" target="_blank">${escapeHTML(user.website)}</a>
            </span>
        </div>
        
        <div class="user-address">
            <h4>📍 Endereço</h4>
            ${escapeHTML(user.address.street)}, ${escapeHTML(user.address.suite)}<br>
            ${escapeHTML(user.address.city)} - ${escapeHTML(user.address.zipcode)}
        </div>
        
        <div class="user-company">
            <h4>🏢 Empresa</h4>
            ${escapeHTML(user.company.name)}<br>
            <em>"${escapeHTML(user.company.catchPhrase)}"</em>
        </div>
    `;
    
    return card;
}

// Função para limpar resultados
function clearResults() {
    resultsContainer.innerHTML = '';
}

// Função para mostrar erro
function showError(message) {
    errorText.textContent = message;
    errorMessage.classList.remove('hidden');
}

// Função para esconder erro
function hideError() {
    errorMessage.classList.add('hidden');
}

// Função para gerenciar estado de carregamento
function setLoadingState(loading) {
    isLoading = loading;
    
    if (loading) {
        fetchButton.disabled = true;
        spinner.classList.remove('hidden');
        btnText.textContent = 'Buscando...';
    } else {
        fetchButton.disabled = false;
        spinner.classList.add('hidden');
        btnText.textContent = 'Buscar Usuários';
    }
}

// Função utilitária para evitar XSS
function escapeHTML(unsafe) {
    if (typeof unsafe !== 'string') return unsafe;
    
    return unsafe
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

// Função para simular dados offline (fallback)
function getOfflineData() {
    return [
        {
            id: 0,
            name: "Modo Offline",
            username: "offline_user",
            email: "offline@example.com",
            phone: "1-234-567-8900",
            website: "example.com",
            address: {
                street: "Rua Offline",
                suite: "Suite 100",
                city: "Cidade Virtual",
                zipcode: "00000-000"
            },
            company: {
                name: "Sistema Offline",
                catchPhrase: "Dados de demonstração"
            }
        }
    ];
}

// Event Listeners
fetchButton.addEventListener('click', fetchUsers);

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
    console.log('Aplicação inicializada. Pronta para consumir API.');
    
    // Verificação inicial de conectividade
    if (!navigator.onLine) {
        showError('Você está offline. Conecte-se à internet para buscar dados reais.');
        statusText.textContent = 'Status: Offline';
    }
    
    // Monitorar status de conexão
    window.addEventListener('online', () => {
        hideError();
        statusText.textContent = 'Status: Online - Pronto para buscar';
    });
    
    window.addEventListener('offline', () => {
        showError('Você está offline. Conecte-se à internet para buscar dados reais.');
        statusText.textContent = 'Status: Offline';
    });
});