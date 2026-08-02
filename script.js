// ==============================
// DADOS INICIAIS (fallback se localStorage vazio)
// ==============================
const defaultMenuData = [
  {
    id: 1,
    name: 'PF Comercial Completo',
    description: 'Bife acebolado suculento, arroz branco soltinho, feijão caseiro com caldo, farofa crocante e salada verde fresca.',
    price: 24.90,
    category: 'executivos',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=300&auto=format&fit=crop&q=80',
    tag: '🔥 Mais Pedido'
  },
  {
    id: 2,
    name: 'Parmegiana de Frango',
    description: 'Filé de frango empanado coberto com molho especial e queijo derretido, acompanha arroz e batata frita crocante.',
    price: 29.90,
    category: 'carnes',
    image: 'https://images.unsplash.com/photo-1632778149955-e80f8ceca2e8?w=300&auto=format&fit=crop&q=80',
    tag: '⭐ Destaque'
  },
  {
    id: 3,
    name: 'Marmita Feijoada Especial',
    description: 'Feijoada completa com carnes nobres, couve refogada, torresmo crocante, arroz e farofa temperada.',
    price: 28.00,
    category: 'executivos',
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=300&auto=format&fit=crop&q=80',
    tag: '🥇 Especial'
  },
  {
    id: 4,
    name: 'Filé à Parmegiana',
    description: 'Filé mignon empanado com molho pomodoro e muçarela gratinada, acompanha espaguete ao alho e óleo.',
    price: 34.90,
    category: 'carnes',
    image: 'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=300&auto=format&fit=crop&q=80',
    tag: '🍝 Premium'
  },
  {
    id: 5,
    name: 'Frango Grelhado com Legumes',
    description: 'Peito de frango grelhado com temperos especiais, acompanha legumes salteados e arroz integral.',
    price: 26.90,
    category: 'carnes',
    image: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=300&auto=format&fit=crop&q=80',
    tag: '🥗 Saudável'
  },
  {
    id: 6,
    name: 'Coca-Cola Zero / Normal 350ml',
    description: 'Lata trincando de gelada, a escolha perfeita para acompanhar seu prato.',
    price: 6.50,
    category: 'bebidas',
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=300&auto=format&fit=crop&q=80',
    tag: '🥤 Gelada'
  },
  {
    id: 7,
    name: 'Suco Natural de Laranja',
    description: 'Suco fresco e natural, feito na hora com laranjas selecionadas.',
    price: 8.50,
    category: 'bebidas',
    image: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?w=300&auto=format&fit=crop&q=80',
    tag: '🍊 Natural'
  },
  {
    id: 8,
    name: 'Pudim de Leite Condensado',
    description: 'Pudim cremoso com calda de caramelo, uma verdadeira tentação.',
    price: 10.00,
    category: 'sobremesas',
    image: 'https://images.unsplash.com/photo-1581382575275-97901c2635b7?w=300&auto=format&fit=crop&q=80',
    tag: '🍮 Caseiro'
  },
  {
    id: 9,
    name: 'Petit Gateau com Sorvete',
    description: 'Bolo de chocolate com recheio quente, acompanha sorvete de creme.',
    price: 14.90,
    category: 'sobremesas',
    image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=300&auto=format&fit=crop&q=80',
    tag: '🍫 Especial'
  },
  {
    id: 10,
    name: 'Água Mineral 500ml',
    description: 'Água mineral natural, leve e refrescante.',
    price: 4.00,
    category: 'bebidas',
    image: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=300&auto=format&fit=crop&q=80',
    tag: '💧 Gelada'
  }
];

// ==============================
// GERENCIADOR DE DADOS (localStorage)
// ==============================

function getMenuData() {
  const stored = localStorage.getItem('saborMenuData');
  if (stored) {
    try {
      const parsed = JSON.parse(stored);
      if (parsed && parsed.length > 0) return parsed;
    } catch(e) {}
  }
  // Se não tiver dados válidos, salva os defaults
  localStorage.setItem('saborMenuData', JSON.stringify(defaultMenuData));
  return defaultMenuData;
}

function saveMenuData(data) {
  localStorage.setItem('saborMenuData', JSON.stringify(data));
}

let menuData = getMenuData();
let nextId = menuData.length > 0 ? Math.max(...menuData.map(i => i.id)) + 1 : 1;

// ==============================
// ESTADO DO PEDIDO
// ==============================
let order = {};

// ==============================
// ELEMENTOS DOM
// ==============================
const menuContainer = document.getElementById('menuContainer');
const totalItemsEl = document.getElementById('totalItems');
const totalPriceEl = document.getElementById('totalPrice');
const totalItemsStat = document.getElementById('totalItemsStat');
const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toastMessage');
const orderModal = document.getElementById('orderModal');
const orderItemsList = document.getElementById('orderItemsList');
const modalTotalPrice = document.getElementById('modalTotalPrice');

// Admin elementos
const adminPanel = document.getElementById('adminPanel');
const adminItemsList = document.getElementById('adminItemsList');
const editId = document.getElementById('editId');
const itemName = document.getElementById('itemName');
const itemPrice = document.getElementById('itemPrice');
const itemCategory = document.getElementById('itemCategory');
const itemDesc = document.getElementById('itemDesc');
const itemTag = document.getElementById('itemTag');
const itemImage = document.getElementById('itemImage');
const imagePreview = document.getElementById('imagePreview');
const imagePreviewImg = document.getElementById('imagePreviewImg');
const formTitle = document.getElementById('formTitle');

// ==============================
// FUNÇÕES DE RENDERIZAÇÃO
// ==============================

function renderMenu(category = 'all') {
  const filteredItems = category === 'all' 
    ? menuData 
    : menuData.filter(item => item.category === category);

  let html = '';
  let currentSection = '';

  filteredItems.forEach((item) => {
    if (currentSection !== item.category) {
      currentSection = item.category;
      const sectionNames = {
        'executivos': '🔥 Pratos Executivos',
        'carnes': '🥩 Carnes & Aves',
        'bebidas': '🥤 Bebidas & Refrigerantes',
        'sobremesas': '🍰 Sobremesas'
      };
      html += `<div class="section-title">
        <i class="fas fa-utensils"></i> ${sectionNames[item.category] || item.category}
        <span class="badge-count">${filteredItems.filter(i => i.category === item.category).length}</span>
      </div>`;
    }

    const quantity = order[item.id]?.quantity || 0;
    const imageUrl = item.image || 'https://via.placeholder.com/300x300/EEE/999?text=Sem+Imagem';

    html += `
      <div class="menu-card" data-id="${item.id}" data-category="${item.category}">
        <img src="${imageUrl}" class="food-img" alt="${item.name}" loading="lazy" onerror="this.src='https://via.placeholder.com/300x300/EEE/999?text=Sem+Imagem'">
        <div class="food-info">
          <h3 class="food-title">${item.name}</h3>
          <div class="food-tags">
            <span class="food-tag highlight">${item.tag || '🍽️ Destaque'}</span>
          </div>
          <p class="food-desc">${item.description || 'Delicioso prato preparado com muito carinho.'}</p>
          <div class="price-row">
            <span class="price">R$ ${item.price.toFixed(2).replace('.', ',')}</span>
            <div class="qty-controls">
              ${quantity > 0 ? `
                <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">−</button>
                <span class="qty-number">${quantity}</span>
                <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
              ` : `
                <button class="add-btn" onclick="addItem(${item.id})">
                  <i class="fas fa-plus"></i> Adicionar
                </button>
              `}
            </div>
          </div>
        </div>
      </div>
    `;
  });

  menuContainer.innerHTML = html || '<p style="text-align:center;padding:40px 0;color:var(--text-muted);">Nenhum item encontrado nesta categoria.</p>';
  updateUI();
}

function renderAdminList() {
  if (menuData.length === 0) {
    adminItemsList.innerHTML = `
      <div class="empty-admin">
        <i class="fas fa-utensils"></i>
        <p>Nenhum item no cardápio. Adicione o primeiro!</p>
      </div>
    `;
    return;
  }

  let html = '';
  menuData.forEach(item => {
    const imageUrl = item.image || 'https://via.placeholder.com/50x50/EEE/999?text=?';
    html += `
      <div class="admin-item-row">
        <img src="${imageUrl}" class="admin-item-preview" alt="${item.name}" onerror="this.src='https://via.placeholder.com/50x50/EEE/999?text=?'">
        <div class="admin-item-info">
          <div class="name">${item.name}</div>
          <div class="meta">
            <span>R$ ${item.price.toFixed(2)}</span>
            <span>${item.category}</span>
            <span>${item.tag || ''}</span>
          </div>
        </div>
        <div class="admin-item-actions">
          <button class="btn-edit" onclick="editItem(${item.id})" title="Editar"><i class="fas fa-pen"></i></button>
          <button class="btn-delete" onclick="deleteItem(${item.id})" title="Excluir"><i class="fas fa-trash"></i></button>
        </div>
      </div>
    `;
  });

  adminItemsList.innerHTML = html;
  totalItemsStat.textContent = menuData.length;
}

// ==============================
// FUNÇÕES DO PEDIDO
// ==============================

function addItem(id) {
  const item = menuData.find(i => i.id === id);
  if (!item) return;

  if (order[id]) {
    order[id].quantity += 1;
  } else {
    order[id] = { ...item, quantity: 1 };
  }

  showToast(`${item.name} adicionado!`);
  renderMenu(getActiveCategory());
}

function updateQuantity(id, delta) {
  if (!order[id]) return;
  order[id].quantity += delta;
  if (order[id].quantity <= 0) delete order[id];
  renderMenu(getActiveCategory());
  updateUI();
}

function removeItem(id) {
  delete order[id];
  renderMenu(getActiveCategory());
  updateUI();
  renderOrderModal();
}

function clearOrder() {
  if (Object.keys(order).length === 0) return;
  if (!confirm('Tem certeza que deseja limpar todo o pedido?')) return;
  order = {};
  renderMenu(getActiveCategory());
  updateUI();
  renderOrderModal();
  closeOrderModal();
  showToast('Pedido limpo!');
}

function getActiveCategory() {
  const activeBtn = document.querySelector('.cat-btn.active');
  return activeBtn ? activeBtn.dataset.category : 'all';
}

function updateUI() {
  const items = Object.values(order);
  const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const count = items.reduce((sum, item) => sum + item.quantity, 0);

  totalItemsEl.textContent = count;
  totalPriceEl.textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;
  totalItemsStat.textContent = menuData.length;
}

// ==============================
// TOAST
// ==============================

function showToast(message, isSuccess = true) {
  toastMessage.textContent = message;
  toast.className = 'toast show';
  toast.style.background = isSuccess ? '#2D2D35' : 'var(--primary)';
  clearTimeout(toast._timeout);
  toast._timeout = setTimeout(() => toast.classList.remove('show'), 2500);
}

// ==============================
// MODAL DO PEDIDO
// ==============================

function openOrderModal() {
  if (Object.keys(order).length === 0) {
    showToast('Seu pedido está vazio! Adicione alguns itens.', false);
    return;
  }
  orderModal.classList.add('active');
  renderOrderModal();
  document.body.style.overflow = 'hidden';
}

function closeOrderModal() {
  orderModal.classList.remove('active');
  document.body.style.overflow = '';
}

function renderOrderModal() {
  const items = Object.values(order);
  if (items.length === 0) {
    orderItemsList.innerHTML = `
      <div style="text-align:center;padding:30px 0;color:var(--text-muted);">
        <i class="fas fa-shopping-bag" style="font-size:40px;display:block;margin-bottom:12px;opacity:0.3;"></i>
        Seu pedido está vazio
      </div>
    `;
    modalTotalPrice.textContent = 'R$ 0,00';
    return;
  }

  let html = '';
  let total = 0;
  items.forEach(item => {
    const subtotal = item.price * item.quantity;
    total += subtotal;
    html += `
      <div class="modal-item">
        <div class="item-info">
          <span class="item-name">${item.name} <span style="color:var(--text-muted);font-size:13px;">x${item.quantity}</span></span>
          <span class="item-price">R$ ${subtotal.toFixed(2).replace('.', ',')}</span>
        </div>
        <button class="item-remove" onclick="removeItem(${item.id})" title="Remover item">✕</button>
      </div>
    `;
  });

  orderItemsList.innerHTML = html;
  modalTotalPrice.textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;
}

// ==============================
// WHATSAPP
// ==============================

function sendWhatsAppOrder() {
  const items = Object.values(order);
  if (items.length === 0) {
    showToast('Adicione pelo menos um item ao pedido!', false);
    return;
  }

  let text = '🍽️ *PEDIDO - SABOR DO SACOMÃ*\n\n';
  let total = 0;
  
  items.forEach((item) => {
    const subtotal = item.price * item.quantity;
    total += subtotal;
    text += `• ${item.name} (x${item.quantity}) - R$ ${subtotal.toFixed(2)}\n`;
  });
  
  text += `\n━━━━━━━━━━━━━━━━\n`;
  text += `💰 *Total: R$ ${total.toFixed(2)}*\n\n`;
  text += '📦 *Forma de Entrega:* \n';
  text += '  [ ] Retirada na loja\n';
  text += '  [ ] Delivery\n\n';
  text += '📍 *Endereço:* \n';
  text += '  [Informe seu endereço aqui]\n\n';
  text += '👤 *Nome:* \n';
  text += '  [Informe seu nome]\n\n';
  text += '📱 *Telefone:* \n';
  text += '  [Informe seu telefone]\n\n';
  text += '💬 *Observações:* \n';
  text += '  [Alguma observação?]\n\n';
  text += '⏱️ *Tempo estimado:* ~40min\n';
  text += '✨ *Obrigado pelo pedido!*';

  // Substitua pelo número real do restaurante
  const phone = '5511999999999';
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
  
  window.open(url, '_blank');
  closeOrderModal();
}

// ==============================
// ADMIN - CRUD COMPLETO
// ==============================

function toggleAdmin() {
  adminPanel.classList.toggle('active');
  if (adminPanel.classList.contains('active')) {
    renderAdminList();
    document.body.style.overflow = 'hidden';
  } else {
    document.body.style.overflow = '';
    cancelEdit();
  }
}

function addImageUrl() {
  const url = itemImage.value.trim();
  if (url) {
    imagePreview.style.display = 'block';
    imagePreviewImg.src = url;
    showToast('URL da imagem adicionada!');
  } else {
    showToast('Por favor, insira uma URL válida.', false);
  }
}

function uploadImage() {
  document.getElementById('imageFileInput').click();
}

function handleFileUpload(event) {
  const file = event.target.files[0];
  if (!file) return;

  if (!file.type.startsWith('image/')) {
    showToast('Por favor, selecione uma imagem válida.', false);
    return;
  }

  const reader = new FileReader();
  reader.onload = function(e) {
    const dataUrl = e.target.result;
    itemImage.value = dataUrl;
    imagePreview.style.display = 'block';
    imagePreviewImg.src = dataUrl;
    showToast('Imagem carregada com sucesso!');
  };
  reader.readAsDataURL(file);
}

function saveItem() {
  const name = itemName.value.trim();
  const price = parseFloat(itemPrice.value);
  const category = itemCategory.value;
  const description = itemDesc.value.trim();
  const tag = itemTag.value.trim();
  const image = itemImage.value.trim() || 'https://via.placeholder.com/300x300/EEE/999?text=Sem+Imagem';

  if (!name) { showToast('Por favor, informe o nome do prato.', false); return; }
  if (isNaN(price) || price <= 0) { showToast('Por favor, informe um preço válido.', false); return; }

  const editIdValue = parseInt(editId.value);

  if (editIdValue) {
    // Editando item existente
    const index = menuData.findIndex(i => i.id === editIdValue);
    if (index !== -1) {
      menuData[index] = {
        ...menuData[index],
        name,
        price,
        category,
        description: description || menuData[index].description,
        tag: tag || menuData[index].tag,
        image
      };
      showToast('Item atualizado com sucesso!');
    }
  } else {
    // Novo item
    const newItem = {
      id: nextId++,
      name,
      price,
      category,
      description: description || 'Delicioso prato preparado com muito carinho.',
      tag: tag || '🍽️ Destaque',
      image
    };
    menuData.push(newItem);
    showToast('Item adicionado com sucesso!');
  }

  saveMenuData(menuData);
  renderAdminList();
  renderMenu(getActiveCategory());
  cancelEdit();
  updateUI();
}

function editItem(id) {
  const item = menuData.find(i => i.id === id);
  if (!item) return;

  editId.value = item.id;
  itemName.value = item.name;
  itemPrice.value = item.price;
  itemCategory.value = item.category;
  itemDesc.value = item.description || '';
  itemTag.value = item.tag || '';
  itemImage.value = item.image || '';

  if (item.image) {
    imagePreview.style.display = 'block';
    imagePreviewImg.src = item.image;
  } else {
    imagePreview.style.display = 'none';
  }

  formTitle.textContent = '✏️ Editar Item';
  document.querySelector('.admin-form h3 i').className = 'fas fa-edit';
  document.querySelector('.btn-save').innerHTML = '<i class="fas fa-save"></i> Atualizar';

  // Scroll para o formulário
  document.querySelector('.admin-form').scrollIntoView({ behavior: 'smooth' });
}

function deleteItem(id) {
  if (!confirm('Tem certeza que deseja excluir este item?')) return;
  
  const item = menuData.find(i => i.id === id);
  menuData = menuData.filter(i => i.id !== id);
  saveMenuData(menuData);
  
  // Remove do pedido se estiver lá
  if (order[id]) delete order[id];
  
  renderAdminList();
  renderMenu(getActiveCategory());
  updateUI();
  showToast(`${item?.name || 'Item'} removido!`);
}

function cancelEdit() {
  editId.value = '';
  itemName.value = '';
  itemPrice.value = '';
  itemCategory.value = 'executivos';
  itemDesc.value = '';
  itemTag.value = '';
  itemImage.value = '';
  imagePreview.style.display = 'none';
  formTitle.textContent = 'Adicionar Novo Item';
  document.querySelector('.admin-form h3 i').className = 'fas fa-plus-circle';
  document.querySelector('.btn-save').innerHTML = '<i class="fas fa-save"></i> Salvar';
}

// ==============================
// CATEGORY NAVIGATION
// ==============================

document.querySelectorAll('.cat-btn').forEach(btn => {
  btn.addEventListener('click', function() {
    document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
    this.classList.add('active');
    renderMenu(this.dataset.category);
  });
});

// Fecha modal do pedido ao clicar fora
orderModal.addEventListener('click', (e) => {
  if (e.target === orderModal) closeOrderModal();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeOrderModal();
});

// ==============================
// INICIALIZAÇÃO
// ==============================

renderMenu('all');
renderAdminList();
updateUI();

console.log('🍽️ Sabor do Sacomã - Cardápio Digital com Admin carregado!');
console.log(`📊 ${menuData.length} itens no cardápio`);
console.log('🔧 Clique no botão "Admin" para gerenciar o cardápio');