// ==============================
// 合約設定
// ==============================
const contractAddress = "0xcB983c9dfBCbf7d6CD9c6054712286161E3B3EE4";
const abi = [
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "spotId",
				"type": "uint256"
			},
			{
				"internalType": "bool",
				"name": "available",
				"type": "bool"
			}
		],
		"name": "forceSetAvailability",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "registerAsLandlord",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "registerAsOfficer",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "registerAsTenant",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "string",
				"name": "location",
				"type": "string"
			},
			{
				"internalType": "uint256",
				"name": "hourlyRate",
				"type": "uint256"
			}
		],
		"name": "registerSpot",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "spotId",
				"type": "uint256"
			}
		],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "spotId",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "durationHours",
				"type": "uint256"
			},
			{
				"internalType": "string",
				"name": "plate",
				"type": "string"
			}
		],
		"name": "rentSpot",
		"outputs": [],
		"stateMutability": "payable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "spotId",
				"type": "uint256"
			}
		],
		"name": "returnSpot",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "user",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "bool",
				"name": "isLandlord",
				"type": "bool"
			},
			{
				"indexed": false,
				"internalType": "bool",
				"name": "isTenant",
				"type": "bool"
			},
			{
				"indexed": false,
				"internalType": "bool",
				"name": "isOfficer",
				"type": "bool"
			}
		],
		"name": "RoleUpdated",
		"type": "event"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "spotId",
				"type": "uint256"
			},
			{
				"internalType": "bool",
				"name": "available",
				"type": "bool"
			}
		],
		"name": "setMySpotAvailability",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "spotId",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "newRate",
				"type": "uint256"
			}
		],
		"name": "setSpotRate",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "uint256",
				"name": "spotId",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "bool",
				"name": "available",
				"type": "bool"
			}
		],
		"name": "SpotAvailabilityUpdated",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "uint256",
				"name": "spotId",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "bool",
				"name": "available",
				"type": "bool"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "officer",
				"type": "address"
			}
		],
		"name": "SpotForceAvailabilityUpdated",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "uint256",
				"name": "spotId",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "newRate",
				"type": "uint256"
			}
		],
		"name": "SpotRateUpdated",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "uint256",
				"name": "spotId",
				"type": "uint256"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "landlord",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "string",
				"name": "location",
				"type": "string"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "hourlyRate",
				"type": "uint256"
			}
		],
		"name": "SpotRegistered",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "uint256",
				"name": "spotId",
				"type": "uint256"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "renter",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "startTime",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "endTime",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "feePaid",
				"type": "uint256"
			}
		],
		"name": "SpotRented",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "uint256",
				"name": "spotId",
				"type": "uint256"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "renter",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "feePaid",
				"type": "uint256"
			}
		],
		"name": "SpotReturned",
		"type": "event"
	},
	{
		"inputs": [],
		"name": "getAvailableSpots",
		"outputs": [
			{
				"internalType": "uint256[]",
				"name": "",
				"type": "uint256[]"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "getMyCurrentSpot",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "getMyIncome",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "getMyRentedSpots",
		"outputs": [
			{
				"internalType": "uint256[]",
				"name": "",
				"type": "uint256[]"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "getMySpots",
		"outputs": [
			{
				"internalType": "uint256[]",
				"name": "",
				"type": "uint256[]"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "user",
				"type": "address"
			}
		],
		"name": "getRoles",
		"outputs": [
			{
				"internalType": "bool",
				"name": "",
				"type": "bool"
			},
			{
				"internalType": "bool",
				"name": "",
				"type": "bool"
			},
			{
				"internalType": "bool",
				"name": "",
				"type": "bool"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "spotId",
				"type": "uint256"
			}
		],
		"name": "isSpotForceDisabled",
		"outputs": [
			{
				"internalType": "bool",
				"name": "",
				"type": "bool"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "nextSpotId",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"name": "rentalHistory",
		"outputs": [
			{
				"internalType": "address",
				"name": "renter",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "startTime",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "endTime",
				"type": "uint256"
			},
			{
				"internalType": "string",
				"name": "vehiclePlate",
				"type": "string"
			},
			{
				"internalType": "uint256",
				"name": "feePaid",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"name": "spots",
		"outputs": [
			{
				"internalType": "address",
				"name": "owner",
				"type": "address"
			},
			{
				"internalType": "string",
				"name": "location",
				"type": "string"
			},
			{
				"internalType": "uint256",
				"name": "hourlyRate",
				"type": "uint256"
			},
			{
				"internalType": "bool",
				"name": "isAvailable",
				"type": "bool"
			},
			{
				"internalType": "address",
				"name": "currentRenter",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "currentStart",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "currentEnd",
				"type": "uint256"
			},
			{
				"internalType": "string",
				"name": "vehiclePlate",
				"type": "string"
			},
			{
				"internalType": "uint256",
				"name": "currentFee",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "totalRentCount",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	}
];

let provider;
let signer;
let contract;
let selectedReturnSpotId = null;

// ==============================
// 工具
// ==============================
function requireConnected() {
  if (!window.ethereum || !contract || !signer) {
    alert("請先連接錢包");
    throw new Error("Wallet not connected");
  }
}
// ==============================
// ==============================
// 分頁切換
// ==============================
async function showTab(tab) {
  // 切換內容
  document.querySelectorAll(".tab-content").forEach(el => {
    el.style.display = "none";
  });

  const target = document.getElementById("tab-" + tab);
  if (target) target.style.display = "block";

  // 切換按鈕 active
  document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
  const btn = document.querySelector(`[data-tab="${tab}"]`);
  if (btn) btn.classList.add("active");

  // 進頁自動載入
  if (tab === "officer") {
    await loadOfficerHistory();
  }
  if (tab === "tenant") {
    // 想要自動載入就留著；不想就註解
    await loadMyCurrentRent();
  }
}

// 綁定 tab 按鈕點擊事件
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const tab = btn.dataset.tab;
      showTab(tab);
    });
  });
});
// ==============================
// 連接錢包
// ==============================
async function connectWallet() {
  if (!window.ethereum) {
    alert("請先安裝 MetaMask");
    return;
  }

  try {
    console.log("requesting accounts...");

    const accounts = await window.ethereum.request({
      method: "eth_requestAccounts"
    });

    if (!accounts || accounts.length === 0) {
      throw new Error("沒有取得帳號");
    }

    const address = accounts[0];

    document.getElementById("wallet").innerText =
      "已連接：" + address.slice(0, 6) + "..." + address.slice(-4);

    // 初始化 ethers（這一步很關鍵）
    provider = new ethers.providers.Web3Provider(window.ethereum);
    signer = provider.getSigner();
    contract = new ethers.Contract(
      CONTRACT_ADDRESS,
      CONTRACT_ABI,
      signer
    );

    console.log("wallet connected:", address);

  } catch (err) {
    console.error("connectWallet error:", err);
    alert("錢包連線失敗，請確認 MetaMask 狀態");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("btnConnectWallet");
  if (btn) {
    btn.addEventListener("click", connectWallet);
  }
});

// ==============================
// 角色相關（核心）
// ==============================
async function applyRoleTabs() {
  const roles = await loadMyRoles();

  // 所有頁籤先隱藏（保守）
  const landlordTabBtn = document.querySelector('[data-tab="landlord"]');
  const tenantTabBtn   = document.querySelector('[data-tab="tenant"]');
  const officerTabBtn  = document.querySelector('[data-tab="officer"]');

  if (landlordTabBtn) landlordTabBtn.style.display = "none";
  if (tenantTabBtn)   tenantTabBtn.style.display   = "none";
  if (officerTabBtn)  officerTabBtn.style.display  = "none";

  // 根據角色顯示
  if (roles.isLandlord && landlordTabBtn) {
    landlordTabBtn.style.display = "inline-block";
  }

  if (roles.isTenant && tenantTabBtn) {
    tenantTabBtn.style.display = "inline-block";
  }

  if (roles.isOfficer && officerTabBtn) {
    officerTabBtn.style.display = "inline-block";
  }
}

async function loadMyRoles() {
  requireConnected();
  const addr = await signer.getAddress();
  const r = await contract.getRoles(addr);

  return {
    isLandlord: r[0],
    isTenant: r[1],
    isOfficer: r[2]
  };
}

function setRoleButtonsDisabled(disabled) {
  document.getElementById("btnLandlord").disabled = disabled;
  document.getElementById("btnTenant").disabled = disabled;
  document.getElementById("btnOfficer").disabled = disabled;
}

async function updateRoleUI() {
  const roles = await loadMyRoles();

  const rolesEl = document.getElementById("roles");
  const btnLandlord = document.getElementById("btnLandlord");
  const btnTenant = document.getElementById("btnTenant");
  const btnOfficer = document.getElementById("btnOfficer");

  // 顯示角色狀態
  if (rolesEl) {
    rolesEl.innerText =
      `房東：${roles.isLandlord} ｜ ` +
      `租客：${roles.isTenant} ｜ ` +
      `Officer：${roles.isOfficer}`;
  }

  // 關鍵：已註冊的角色，按鈕暗掉
  if (btnLandlord) btnLandlord.disabled = roles.isLandlord;
  if (btnTenant)   btnTenant.disabled   = roles.isTenant;
  if (btnOfficer)  btnOfficer.disabled  = roles.isOfficer;
}


async function registerLandlord() {
  requireConnected();

  const btn = document.getElementById("btnLandlord");
  const rolesEl = document.getElementById("roles");

  try {
    // 進入註冊中狀態
    if (btn) btn.disabled = true;
    if (rolesEl) rolesEl.innerText = "註冊房東中，請等待區塊確認…";

    const tx = await contract.registerAsLandlord();
    await tx.wait();

    if (rolesEl) rolesEl.innerText = "註冊為房東成功";

    await updateRoleUI();
    await applyRoleTabs(); // 顯示房東頁籤

  } catch (err) {
    console.error(err);
    if (rolesEl) rolesEl.innerText = "註冊房東失敗或已註冊";
  } finally {
    if (btn) btn.disabled = false;
  }
}


async function registerTenant() {
  requireConnected();

  const btn = document.getElementById("btnTenant");
  const rolesEl = document.getElementById("roles");

  try {
    if (btn) btn.disabled = true;
    if (rolesEl) rolesEl.innerText = "註冊租客中，請等待區塊確認…";

    const tx = await contract.registerAsTenant();
    await tx.wait();

    if (rolesEl) rolesEl.innerText = "註冊為租客成功";

    await updateRoleUI();
    await applyRoleTabs();

  } catch (err) {
    console.error(err);
    if (rolesEl) rolesEl.innerText = "註冊租客失敗或已註冊";
  } finally {
    if (btn) btn.disabled = false;
  }
}


async function registerOfficer() {
  requireConnected();

  const btn = document.getElementById("btnOfficer");
  const rolesEl = document.getElementById("roles");

  try {
    // ⭐ 註冊中狀態
    if (btn) btn.disabled = true;
    if (rolesEl) rolesEl.innerText = "註冊管理人員中，請等待區塊確認…";

    const tx = await contract.registerAsOfficer();
    await tx.wait();

    if (rolesEl) rolesEl.innerText = "註冊為管理人員成功";

    await updateRoleUI();
    await applyRoleTabs(); // ⭐ 顯示 Officer 頁籤

  } catch (err) {
    console.error(err);
    if (rolesEl) rolesEl.innerText = "註冊管理人員失敗或已註冊";
  } finally {
    if (btn) btn.disabled = false;
  }
}


// ==============================
// 房東功能（全部防呆）
// ==============================
async function registerSpot() {
  requireConnected();

  const locInput = document.getElementById("loc");
  const rateInput = document.getElementById("rate");
  const fileInput = document.getElementById("spotImage");
  const previewImg = document.getElementById("previewImage");
  const btn = document.getElementById("btnRegisterSpot");
  const statusEl = document.getElementById("registerSpotStatus");

  const loc = locInput?.value.trim();
  const rate = rateInput?.value;

  if (!loc || !rate) {
    alert("請填寫車位位置與租金");
    return;
  }

  try {
    // ✅ 新增中狀態
    if (btn) btn.disabled = true;
    if (statusEl) statusEl.innerText = "新增中，請等待區塊確認…";

    // 1️⃣ 上鏈（不含圖片）
    const tx = await contract.registerSpot(loc, rate);
    await tx.wait();

    // 2️⃣ 取得 spotId
    const nextId = await contract.nextSpotId();
    const spotId = Number(nextId) - 1;

    // 3️⃣ 圖片暫存（Demo 用）
    if (fileInput && fileInput.files.length > 0) {
      const file = fileInput.files[0];
      const reader = new FileReader();

      reader.onload = () => {
        const images = JSON.parse(localStorage.getItem("spotImages") || "{}");
        images[spotId] = reader.result;
        localStorage.setItem("spotImages", JSON.stringify(images));
      };

      reader.readAsDataURL(file);
    }

    // ✅ 成功狀態
    if (statusEl) statusEl.innerText = "新增車位成功";

    // ✅ 清空表單（你要的重點）
    if (locInput) locInput.value = "";
    if (rateInput) rateInput.value = "";
    if (fileInput) fileInput.value = "";
    if (previewImg) {
      previewImg.src = "";
      previewImg.style.display = "none";
    }

  } catch (err) {
    console.error(err);
    if (statusEl) statusEl.innerText = "新增失敗，請稍後再試";
  } finally {
    if (btn) btn.disabled = false;
  }
}

document.getElementById("spotImage")?.addEventListener("change", (e) => {
  const file = e.target.files[0];
  const img = document.getElementById("previewImage");

  if (!file || !img) return;

  const reader = new FileReader();
  reader.onload = () => {
    img.src = reader.result;
    img.style.display = "block";
  };
  reader.readAsDataURL(file);
});


async function editRate() {
  requireConnected();

  const spotIdEl = document.getElementById("editSpotId");
  const rateEl = document.getElementById("editRate");
  const btn = document.getElementById("btnEditRate");
  const statusEl = document.getElementById("editRateStatus");

  if (!spotIdEl || !rateEl || !btn || !statusEl) {
    alert("頁面元件不完整");
    return;
  }

  const spotId = spotIdEl.value.trim();
  const rateInput = rateEl.value.trim();

  if (!spotId || !rateInput) {
    alert("請輸入 Spot ID 與新租金");
    return;
  }

  let newRate;
  try {
    newRate = ethers.BigNumber.from(rateInput);
  } catch {
    alert("租金必須是數字（wei）");
    return;
  }

  try {
    // ===== 進入「修改中」狀態 =====
    btn.disabled = true;
    statusEl.innerText = "修改中…請在錢包確認並等待區塊確認";

    const tx = await contract.setSpotRate(spotId, newRate);
    await tx.wait();

    statusEl.innerText = "修改成功";
    statusEl.style.color = "#2ecc71";

    await getMySpots();

  } catch (err) {
    console.error(err);
    statusEl.innerText = "修改失敗（交易取消或權限不足）";
    statusEl.style.color = "#e74c3c";
  } finally {
    // ===== 結束狀態 =====
    btn.disabled = false;
  }
}

async function getMySpots() {
  requireConnected();

  const container = document.getElementById("mySpotsList");
  container.innerHTML = "";

  const roles = await loadMyRoles();
  if (!roles.isLandlord) {
    container.innerHTML = `<div class="hint">你目前還不是房東</div>`;
    return;
  }

  const nextId = await contract.nextSpotId();
  const myAddr = (await signer.getAddress()).toLowerCase();

  // 讀取圖片資料
  const images = JSON.parse(localStorage.getItem("spotImages") || "{}");

  let found = false;

  for (let i = 1; i < nextId; i++) {
    const s = await contract.spots(i);

    if (s.owner.toLowerCase() === myAddr) {
      found = true;
      const rateEth = ethers.utils.formatEther(s.hourlyRate);
      const statusText = s.isAvailable ? "可出租" : "出租中";
      const statusClass = s.isAvailable ? "available" : "busy";

      // 如果有圖片才顯示
      const imageHtml = images[i]
        ? `<img src="${images[i]}"
               style="width:20%; margin-top:12px; border-radius:12px;">`
        : "";

      const card = document.createElement("div");
      card.className = "landlord-spot-card";
      card.innerHTML = `
        <div class="landlord-spot-header">
          <div class="landlord-spot-title">Spot #${i}</div>
          <div class="landlord-spot-status ${statusClass}">
            ${statusText}
          </div>
        </div>

        <div class="landlord-spot-row">
          <span class="label">位置</span>
          <span class="value">${s.location}</span>
        </div>

        <div class="landlord-spot-row">
          <span class="label">每小時租金</span>
          <span class="value">${rateEth} ETH</span>
        </div>

        ${imageHtml}
      `;

      container.appendChild(card);
    }
  }

  if (!found) {
    container.innerHTML = `<div class="hint">你目前沒有任何車位</div>`;
  }
}



async function getMyIncome() {
  requireConnected();

  try {
    const roles = await loadMyRoles();
    if (!roles.isLandlord) {
      myIncome.innerText = "你目前不是房東";
      return;
    }

    const incomeWei = await contract.getMyIncome();
    myIncome.innerText =
      ethers.utils.formatEther(incomeWei) + " ETH";

  } catch (err) {
    console.error(err);
    myIncome.innerText = "讀取收益失敗（合約或地址不一致）";
  }
}

// ==============================
// 租客功能（保持合約規則）
// ==============================
async function getAvailableSpotsUI() {
  requireConnected();

  const list = document.getElementById("availableSpotsList");
  const select = document.getElementById("rentSpotSelect");

  list.innerHTML = "";
  select.innerHTML = `<option value="">請選擇可租用車位</option>`;

  const ids = await contract.getAvailableSpots();

  if (ids.length === 0) {
    list.innerHTML = `<div class="hint">目前沒有可租用車位</div>`;
    return;
  }

  // 讀取圖片
  const images = JSON.parse(localStorage.getItem("spotImages") || "{}");

  for (const id of ids) {
    const s = await contract.spots(id);
    const rateEth = ethers.utils.formatEther(s.hourlyRate);

    // 如果有圖片才顯示
    const imageHtml = images[id]
      ? `<img src="${images[id]}"
             style="width:20%; margin-top:12px; border-radius:12px;">`
      : "";

    const card = document.createElement("div");
    card.className = "spot-card";
    card.innerHTML = `
      <div class="spot-card-header">
        <div class="spot-title">Spot #${id}</div>
        <div class="spot-status available">可租用</div>
      </div>

      <div class="spot-location">
        📍 ${s.location}
      </div>

      <div class="spot-price">
        <div class="price-label">每小時租金</div>
        <div class="price-value">${rateEth} ETH</div>
      </div>

      ${imageHtml}
    `;

    // 點卡片自動選擇
    card.onclick = () => {
      select.value = id;
      select.scrollIntoView({ behavior: "smooth", block: "center" });
    };

    list.appendChild(card);

    // 下拉選單
    const opt = document.createElement("option");
    opt.value = id;
    opt.innerText = `#${id}｜${s.location}｜${rateEth} ETH/hr`;
    select.appendChild(opt);
  }
}


async function rentSpot() {
  requireConnected();

  const spotId = document.getElementById("rentSpotSelect")?.value;
  const hours = document.getElementById("rentHours")?.value.trim();
  const plate = document.getElementById("rentPlate")?.value.trim();
  const statusEl = document.getElementById("rentStatus");
  const btn = document.getElementById("btnRent");

  if (!spotId || !hours || !plate) {
    alert("請選擇車位並填寫完整資料");
    return;
  }

  try {
    if (btn) btn.disabled = true;
    if (statusEl) statusEl.innerText = "租用中，請在錢包確認…";

    const s = await contract.spots(spotId);
    const total = s.hourlyRate.mul(hours);

    const tx = await contract.rentSpot(
      spotId,
      hours,
      plate,
      { value: total }
    );
    await tx.wait();

    if (statusEl) statusEl.innerText = "租用成功";

    // 清空欄位
    const select = document.getElementById("rentSpotSelect");
    if (select) select.value = "";
    document.getElementById("rentHours").value = "";
    document.getElementById("rentPlate").value = "";

    // 重新整理清單
    getAvailableSpotsUI();

  } catch (err) {
    console.error(err);
    if (statusEl) statusEl.innerText = "租用失敗";
  } finally {
    if (btn) btn.disabled = false;
  }
}


async function loadMyCurrentRent() {
  requireConnected();

  const infoEl = document.getElementById("currentRentInfo");
  const returnBtn = document.getElementById("btnReturnSpot");

  // 每次查詢先重置
  infoEl.innerHTML = `<div class="hint">查詢中…</div>`;
  selectedReturnSpotId = null;
  returnBtn.style.display = "none";
  returnBtn.disabled = true;

  try {
    const spotId = await contract.getMyCurrentSpot();

    if (spotId.toString() === "0") {
      infoEl.innerHTML = `<div class="hint">目前沒有租用任何車位</div>`;
      return;
    }

    const spot = await contract.spots(spotId);
    const rateEth = ethers.utils.formatEther(spot.hourlyRate);

    const now = Math.floor(Date.now() / 1000);
    const endTime = spot.currentEnd.toNumber();
    const expired = now >= endTime;

    infoEl.innerHTML = `
      <div
        class="spot-card selectable"
        id="currentRentCard-${spotId}"
        onclick="selectCurrentRent(${spotId})"
      >
        <div class="spot-card-header">
          <div class="spot-title">Spot #${spotId}</div>
          <div class="spot-status ${expired ? "busy" : "available"}">
            ${expired ? "已到期（待歸還）" : "租用中"}
          </div>
        </div>

        <div class="spot-location">📍 ${spot.location}</div>

        <div class="spot-price">
          <div class="price-label">每小時租金</div>
          <div class="price-value">${rateEth} ETH</div>
        </div>

        <div class="hint" style="margin-top:8px;">
          到期時間：${new Date(endTime * 1000).toLocaleString()}
        </div>

        <div class="hint" style="margin-top:6px;">
          點擊卡片後才可歸還
        </div>
      </div>
    `;

    // ⚠️ 注意：這裡「不可以」自動 enable 歸還

  } catch (err) {
    console.error(err);
    infoEl.innerHTML = `<div class="hint">查詢失敗</div>`;
  }
}

function selectCurrentRent(spotId) {
  document
    .querySelectorAll("#currentRentInfo .spot-card")
    .forEach(c => c.classList.remove("selected"));

  const card = document.getElementById(`currentRentCard-${spotId}`);
  if (!card) return;

  card.classList.add("selected");
  selectedReturnSpotId = spotId;

  const btn = document.getElementById("btnReturnSpot");
  btn.style.display = "inline-block";
  btn.disabled = false;
}

async function returnMySpot() {
  requireConnected();

  if (selectedReturnSpotId === null) {
    alert("請先選取要歸還的車位");
    return;
  }

  const btn = document.getElementById("btnReturnSpot");
  btn.disabled = true;

  try {
    const tx = await contract.returnSpot(selectedReturnSpotId);
    await tx.wait();

    alert("已成功歸還車位");

    selectedReturnSpotId = null;

    await loadMyCurrentRent();
    await getAvailableSpotsUI();

  } catch (err) {
    console.error(err);
    alert("歸還失敗或交易取消");
  } finally {
    btn.disabled = false;
  }
}


// ==============================
// Officer 功能



async function loadOfficerHistory() {
  requireConnected();

  const container = document.getElementById("officerHistoryList");
  const statusEl = document.getElementById("officerLogStatus");
  const btn = document.getElementById("btnLoadOfficer");

  container.innerHTML = "";
  statusEl.innerText = "讀取區塊鏈事件中…";
  btn.disabled = true;

  let rows = [];

  try {
    // ===== 上架 =====
    const regLogs = await contract.queryFilter(
      contract.filters.SpotRegistered(),
      0,
      "latest"
    );

    for (const log of regLogs) {
      const { spotId, landlord, location, hourlyRate } = log.args;
      rows.push({
        block: log.blockNumber,
        type: "車位上架",
        css: "up",
        data: [
          ["Spot ID", spotId.toString()],
          ["位置", location],
          ["房東", shortenAddr(landlord)],
          ["租金", `${ethers.utils.formatEther(hourlyRate)} ETH`]
        ],
        note: "新增車位"
      });
    }

    // ===== 租用 =====
    const rentLogs = await contract.queryFilter(
      contract.filters.SpotRented(),
      0,
      "latest"
    );

    for (const log of rentLogs) {
      const { spotId, renter, startTime, endTime, feePaid } = log.args;
      rows.push({
        block: log.blockNumber,
        type: "車位被租用",
        css: "rent",
        data: [
          ["Spot ID", spotId.toString()],
          ["租客", shortenAddr(renter)],
          [
            "租期",
            `${new Date(startTime * 1000).toLocaleString()} ～ ${new Date(endTime * 1000).toLocaleString()}`
          ],
          ["租金", `${ethers.utils.formatEther(feePaid)} ETH`]
        ],
        note: "租用成功"
      });
    }

    // ===== 歸還 =====
    const returnLogs = await contract.queryFilter(
      contract.filters.SpotReturned(),
      0,
      "latest"
    );

    for (const log of returnLogs) {
      const { spotId, renter, feePaid } = log.args;
      rows.push({
        block: log.blockNumber,
        type: "車位歸還",
        css: "return",
        data: [
          ["Spot ID", spotId.toString()],
          ["租客", shortenAddr(renter)],
          ["結算金額", `${ethers.utils.formatEther(feePaid)} ETH`]
        ],
        note: "租用完成"
      });
    }

  } catch (err) {
    console.error(err);
    statusEl.innerText = "讀取失敗";
    btn.disabled = false;
    return;
  }

  // 依區塊高度排序（舊 → 新）
  rows.sort((a, b) => a.block - b.block);

  if (rows.length === 0) {
    container.innerHTML = `<div class="hint">尚無任何歷史紀錄</div>`;
    statusEl.innerText = "尚無資料";
  } else {
    rows.forEach((r, index) => {
      const card = document.createElement("div");
      card.className = `officer-card ${r.css}`;

      // ⭐ 關鍵：用 index 當顯示序號
      let html = `<div class="title">#${index + 1} ${r.type}</div>`;

      for (const [k, v] of r.data) {
        html += `<div class="row"><span class="label">${k}：</span>${v}</div>`;
      }

      html += `<div class="row"><span class="label">備註：</span>${r.note}</div>`;

      card.innerHTML = html;
      container.appendChild(card);
    });

    statusEl.innerText = `共 ${rows.length} 筆歷史紀錄`;
  }

  btn.disabled = false;
}

function shortenAddr(addr) {
  return addr.slice(0, 6) + "..." + addr.slice(-4);
}

// ==============================
// CSP-safe 事件綁定（一次到位）
// ==============================
document.addEventListener("DOMContentLoaded", async () => {

  // ===== index.html：連接錢包 =====
  const btnConnect = document.getElementById("btnConnectWallet");
  if (btnConnect) {
    btnConnect.addEventListener("click", async () => {
      if (!window.ethereum) {
        alert("請先安裝 MetaMask");
        return;
      }

      try {
        const accounts = await window.ethereum.request({
          method: "eth_requestAccounts"
        });

        localStorage.setItem("walletConnected", "true");
        localStorage.setItem("walletAddress", accounts[0]);

        window.location.href = "test.html";
      } catch (err) {
        console.error(err);
        alert("錢包連線失敗或被取消");
      }
    });
  }

  // ===== test.html：進站檢查 =====
  if (document.getElementById("wallet")) {
    if (!localStorage.getItem("walletConnected")) {
      window.location.href = "index.html";
      return;
    }

    await connectWallet();
    await applyRoleTabs();
  }

  // ===== 角色註冊 =====
  document.getElementById("btnLandlord")
    ?.addEventListener("click", registerLandlord);

  document.getElementById("btnTenant")
    ?.addEventListener("click", registerTenant);

  document.getElementById("btnOfficer")
    ?.addEventListener("click", registerOfficer);

  // ===== 房東 =====
  document.getElementById("btnRegisterSpot")
    ?.addEventListener("click", registerSpot);

  document.getElementById("btnMySpots")
    ?.addEventListener("click", getMySpots);

  document.getElementById("btnMyIncome")
    ?.addEventListener("click", getMyIncome);

  // ===== 租客 =====
  document.getElementById("btnAvailableSpots")
    ?.addEventListener("click", getAvailableSpotsUI);

  document.getElementById("btnRent")
    ?.addEventListener("click", rentSpot);

  document.getElementById("btnCurrentRent")
    ?.addEventListener("click", loadMyCurrentRent);

  document.getElementById("btnReturnSpot")
    ?.addEventListener("click", returnMySpot);

  // ===== Officer =====
  document.getElementById("btnLoadOfficer")
    ?.addEventListener("click", loadOfficerHistory);

});



