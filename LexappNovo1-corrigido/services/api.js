// Ajuste o IP conforme o ambiente:
// Android Emulator: http://10.0.2.2:8081/api
// Expo Go no celular: http://IP-DO-SEU-COMPUTADOR:8081/api
// Web/local: http://localhost:8081/api
export const API_BASE_URL = "http://10.0.2.2:8082/api";

const camposEndereco = ['logradouro', 'numero', 'complemento', 'cidade', 'uf', 'cep'];

function montarPayload(pessoa) {
  const payload = { ...pessoa };
  payload.endereco = {};

  camposEndereco.forEach((campo) => {
    payload.endereco[campo] = pessoa[campo] || '';
    delete payload[campo];
  });

  return payload;
}

function normalizarPessoa(pessoa) {
  if (!pessoa) return pessoa;

  return {
    ...pessoa,
    logradouro: pessoa.endereco?.logradouro || pessoa.logradouro || '',
    numero: pessoa.endereco?.numero || pessoa.numero || '',
    complemento: pessoa.endereco?.complemento || pessoa.complemento || '',
    cidade: pessoa.endereco?.cidade || pessoa.cidade || '',
    uf: pessoa.endereco?.uf || pessoa.uf || '',
    cep: pessoa.endereco?.cep || pessoa.cep || '',
  };
}

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  const text = await response.text();
  const data = text ? JSON.parse(text) : null;

  if (!response.ok) {
    throw new Error(data?.message || data?.erro || data?.error || 'Erro na comunicação com o servidor.');
  }

  return data;
}

export const api = {
  login: (email, senha) =>
    request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, senha }),
    }),

  buscarAdvogado: async (id) =>
    normalizarPessoa(await request(`/advogados/${id}`)),

  criarAdvogado: async (advogado) =>
    normalizarPessoa(
      await request('/advogados', {
        method: 'POST',
        body: JSON.stringify(montarPayload(advogado)),
      })
    ),

  listarClientes: async (busca = '') => {
    const dados = await request(`/clientes${busca ? `?busca=${encodeURIComponent(busca)}` : ''}`);
    return Array.isArray(dados) ? dados.map(normalizarPessoa) : [];
  },

  criarCliente: async (cliente) =>
    normalizarPessoa(
      await request('/clientes', {
        method: 'POST',
        body: JSON.stringify(montarPayload(cliente)),
      })
    ),

  atualizarCliente: async (id, cliente) =>
    normalizarPessoa(
      await request(`/clientes/${id}`, {
        method: 'PUT',
        body: JSON.stringify(montarPayload(cliente)),
      })
    ),

  excluirCliente: (id) =>
    request(`/clientes/${id}`, {
      method: 'DELETE',
    }),
};
