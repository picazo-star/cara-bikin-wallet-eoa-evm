// Generate wallet EOA EVM baru (ethers v6).
// Jalankan: node create-wallet.mjs
//
// PENTING: private key yang tercetak HANYA tampil sekali di terminal.
// Simpan segera ke password manager / keyring, JANGAN commit ke git,
// JANGAN kirim ke siapa pun, JANGAN tampilkan di chat.
import { Wallet } from "ethers";

const wallet = Wallet.createRandom();

console.log("Alamat     :", wallet.address);
console.log("Private key:", wallet.privateKey, "(SIMPAN & RAHASIAKAN)");

// Bukti alamat ini berasal dari key di atas: derive ulang, harus sama.
const check = new Wallet(wallet.privateKey);
console.log("Verifikasi alamat cocok:", check.address === wallet.address);
