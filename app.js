import { createPublicClient, createWalletClient, custom, http, getContract } from 'viem';
import { localhost } from 'viem/chains';

// العنوان الذي حصلنا عليه من الـ Terminal
const contractAddress = '0x5FbDB2315678afecb367f032d93F642f64180aa3';

// الـ ABI (هذا يخبر المتصفح كيف ينادي دوال عقدك)
const abi = [
  { "inputs": [], "name": "inc", "outputs": [], "stateMutability": "nonpayable", "type": "function" },
  { "inputs": [], "name": "reset", "outputs": [], "stateMutability": "nonpayable", "type": "function" },
  { "inputs": [], "name": "x", "outputs": [{ "internalType": "uint256", "name": "", "type": "uint256" }], "stateMutability": "view", "type": "function" }
];

// إعداد الاتصال
const client = createPublicClient({ chain: localhost, transport: http() });
const walletClient = createWalletClient({ chain: localhost, transport: custom(window.ethereum) });

const contract = getContract({ address: contractAddress, abi, client: { public: client, wallet: walletClient } });

// دالة قراءة القيمة
window.updateValue = async () => {
  const value = await contract.read.x();
  document.getElementById('contract-value').innerText = `Current Value: ${value}`;
};

// دالة الزيادة
window.inc = async () => {
  const [account] = await walletClient.getAddresses();
  await contract.write.inc({ account });
  window.updateValue();
};

// دالة التصفير
window.reset = async () => {
  const [account] = await walletClient.getAddresses();
  await contract.write.reset({ account });
  window.updateValue();
};