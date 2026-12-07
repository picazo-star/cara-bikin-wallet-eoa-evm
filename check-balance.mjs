// Cek saldo native token sebuah alamat EOA via RPC.
// Jalankan: node check-balance.mjs <alamat> [rpc-url]
// Contoh: node check-balance.mjs 0x0000000000000000000000000000000000000000
import { JsonRpcProvider, formatEther, isAddress } from "ethers";

const address = process.argv[2];
const rpc = process.argv[3] ?? "https://ethereum-sepolia-rpc.publicnode.com";

if (!address || !isAddress(address)) {
  console.error("Pakai: node check-balance.mjs <alamat> [rpc-url]");
  process.exit(1);
}

const provider = new JsonRpcProvider(rpc);
const balance = await provider.getBalance(address);

console.log("Alamat :", address);
console.log("Saldo  :", formatEther(balance), "ETH");
console.log("RPC    :", rpc);
