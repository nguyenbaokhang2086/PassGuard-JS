const openAddBtn = document.getElementById("openAddBtn");
const addModal = document.getElementById("addModal");
const deleteModal = document.getElementById("deleteModal");
const closeX = document.getElementById("closeX");
const btnCancelAdd = document.getElementById("btnCancelAdd");
const btnSave = document.getElementById("btnSave");
const btnCancelDelete = document.getElementById("btnCancelDelete");
const btnConfirmDelete = document.getElementById("btnConfirmDelete");
const inputWeb = document.getElementById("webName");
const inputUser = document.getElementById("username");
const inputPass = document.getElementById("password");
const list = document.getElementById("list");
const deleteText = document.getElementById("deleteText");
const modalTitle = document.querySelector(".modal-title");
const searchhh = document.getElementById("searchhh");
let accountId = null;
let listAccount = JSON.parse(localStorage.getItem("PassGuardData")) || [];
function renderAccountList() {
  list.innerHTML = "";
  if (listAccount.length === 0) {
    list.innerHTML = `
            <div class="empty-state">
                <div class="key-icon"><img src="key.png" alt="Key Icon" style="width: 40px; height: 40px;"></div>
                <div class="empty-title">Danh sách trống</div>
                <div class="empty-text">Vui lòng thêm tài khoản để bắt đầu quản lý.</div>
            </div>`;
    return;
  }

  listAccount.forEach(function (account) {
    const itemHTML = `
            <div class="item" style="justify-content: space-between; align-items: center; background: white; padding: 15px; margin-bottom: 12px; border-radius: 12px; border: 1px solid #e2e8f0;">
                <div class="info">
                  <div>
                      <div style="font-weight: bold; font-size: 16px;">${account.web}</div>
                      <small style="color: #64748b;">${account.user}</small>
                  </div>
                  <div class="actions" style="display: flex; gap: 8px;">
                      <button class="btn gray" style="padding: 6px 12px; cursor: pointer; border-radius: 6px; border: 1px solid #ddd;" data-id="${account.id}" btn-type="edit">Sửa</button>
                      <button class="btn danger" style="padding: 6px 12px; background: #fee2e2; color: #ef4444; border: none; border-radius: 6px; cursor: pointer;" data-id="${account.id}" btn-type="delete">Xóa</button>
                  </div>
                </div>
                <div class="pass-container">
                        <div class="pass">
                            <input class="pass-input" id="pass-text-${account.id}" class="text-slate-400 italic" type="password" value="${account.pass}"/>
                        </div>
                        <div class="pass-actions">
                          <button onclick="toggleItemVisibility(${account.id})" class="eye-btn">
                           <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 640 640"><!--!Font Awesome Free v7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M320 96C239.2 96 174.5 132.8 127.4 176.6C80.6 220.1 49.3 272 34.4 307.7C31.1 315.6 31.1 324.4 34.4 332.3C49.3 368 80.6 420 127.4 463.4C174.5 507.1 239.2 544 320 544C400.8 544 465.5 507.2 512.6 463.4C559.4 419.9 590.7 368 605.6 332.3C608.9 324.4 608.9 315.6 605.6 307.7C590.7 272 559.4 220 512.6 176.6C465.5 132.9 400.8 96 320 96zM176 320C176 240.5 240.5 176 320 176C399.5 176 464 240.5 464 320C464 399.5 399.5 464 320 464C240.5 464 176 399.5 176 320zM320 256C320 291.3 291.3 320 256 320C244.5 320 233.7 317 224.3 311.6C223.3 322.5 224.2 333.7 227.2 344.8C240.9 396 293.6 426.4 344.8 412.7C396 399 426.4 346.3 412.7 295.1C400.5 249.4 357.2 220.3 311.6 224.3C316.9 233.6 320 244.4 320 256z"/></svg>
                        </button>
                        <button onclick="copyToClipboard(${account.id})" class="copy-btn">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 640 640"><!--!Font Awesome Free v7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M288 64C252.7 64 224 92.7 224 128L224 384C224 419.3 252.7 448 288 448L480 448C515.3 448 544 419.3 544 384L544 183.4C544 166 536.9 149.3 524.3 137.2L466.6 81.8C454.7 70.4 438.8 64 422.3 64L288 64zM160 192C124.7 192 96 220.7 96 256L96 512C96 547.3 124.7 576 160 576L352 576C387.3 576 416 547.3 416 512L416 496L352 496L352 512L160 512L160 256L176 256L176 192L160 192z"/></svg>
                        </button>
                        </div>
                    </div>
            </div>`;
    list.innerHTML += itemHTML;
  });

  assignActionButtons();
}

function assignActionButtons() {
  const editBtns = document.querySelectorAll('[btn-type="edit"]');
  const deleteBtns = document.querySelectorAll('[btn-type="delete"]');

  editBtns.forEach((btn) => {
    btn.onclick = function () {
      const id = parseInt(this.getAttribute("data-id"));
      editAccount(id);
    };
  });

  deleteBtns.forEach((btn) => {
    btn.onclick = function () {
      const id = parseInt(this.getAttribute("data-id"));
      openDeleteConfirm(id);
    };
  });
}

function editAccount(id) {
  const account = listAccount.find((a) => a.id === id);
  if (!account) return;
  accountId = id;
  inputWeb.value = account.web;
  inputUser.value = account.user;
  inputPass.value = account.pass;
  modalTitle.innerText = "Chỉnh Sửa Thông Tin";
  btnSave.innerText = "Lưu Thay Đổi";
  addModal.classList.add("active");
}

function openDeleteConfirm(id) {
  accountId = id;
  deleteText.innerText = "Bạn có chắc muốn xóa tài khoản này không?";
  deleteModal.classList.add("active");
}
openAddBtn.onclick = function () {
  accountId = null;
  inputWeb.value = "";
  inputUser.value = "";
  inputPass.value = "";
  modalTitle.innerText = "Thêm Tài Khoản Mới";
  btnSave.innerText = "Lưu Dữ Liệu";
  addModal.classList.add("active");
};
const closeAddModal = () => addModal.classList.remove("active");
closeX.onclick = closeAddModal;
btnCancelAdd.onclick = closeAddModal;
btnCancelDelete.onclick = () => deleteModal.classList.remove("active");
btnConfirmDelete.onclick = function () {
  listAccount = listAccount.filter((a) => a.id !== accountId);
  saveToLocal();
  renderAccountList();
  deleteModal.classList.remove("active");
};

function saveToLocal() {
  localStorage.setItem("PassGuardData", JSON.stringify(listAccount));
}
renderAccountList();

btnSave.onclick = function () {
  const web = inputWeb.value.trim();
  const user = inputUser.value.trim();
  const pass = inputPass.value.trim();

  if (!web || !user || !pass) {
    alert("Vui lòng nhập đầy đủ thông tin.");
    return;
  }

  const account = {
    id: Date.now(),
    web,
    user,
    pass,
  };

  if (accountId) {
    const targetAccount = listAccount.find((a) => a.id === accountId);
    if (!targetAccount) return;
    targetAccount.web = account.web;
    targetAccount.user = account.user;
    targetAccount.pass = account.pass;
  } else {
    listAccount.push(account);
  }

  saveToLocal();
  renderAccountList();
  closeAddModal();
};

//create function copyToClipboard
function copyToClipboard(id) {
  const account = listAccount.find((a) => a.id === id);
  if (!account) return;

  const tempInput = document.createElement("input");
  tempInput.value = account.pass;
  document.body.appendChild(tempInput);

  tempInput.select();
  document.execCommand("copy");

  document.body.removeChild(tempInput);
  alert("Mật khẩu đã được sao chép!");
}

//create function toggleItemVisibility
function toggleItemVisibility(id) {
  const account = listAccount.find((a) => a.id === id);
  if (!account) return;

  const passInput = document.getElementById(`pass-text-${account.id}`);
  if (passInput.type === "password") {
    passInput.type = "text";
  } else {
    passInput.type = "password";
  }
}
