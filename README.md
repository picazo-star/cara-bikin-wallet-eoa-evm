# Cara Bikin Wallet EOA EVM Pakai Muse

Panduan singkat bikin wallet EOA (*Externally Owned Account*) untuk jaringan EVM
(Ethereum, BSC, Base, Arbitrum, Sepolia, dll.) — dibantu Muse, lengkap dengan
contoh kode yang bisa dijalankan sendiri.

## Apa itu wallet EOA?

- Akun yang dikendalikan **satu private key** (bukan smart contract).
- Alamat wallet diturunkan dari public key — satu key, satu alamat.
- Dipakai untuk testnet, airdrop farming, dan transaksi sehari-hari.
- Beda dengan *smart contract wallet* (mis. multisig / account abstraction)
  yang aturannya disimpan di kontrak.

## Cara 1 — Suruh Muse (paling cepat)

Copy-paste perintah ini ke Muse:

> "Buatkan saya satu wallet EOA EVM baru untuk testnet. Simpan private
> key-nya di keyring, jangan pernah tampilkan kuncinya di chat. Kasih tahu
> saya alamatnya saja."

Yang dilakukan Muse:

1. Generate key acak — `ethers.Wallet.createRandom()`.
2. Simpan private key ke **keyring sistem** (`secret-tool`), bukan ke file
   biasa, bukan ke chat, bukan ke log.
3. Laporkan **alamatnya saja** ke kamu.
4. Verifikasi alamat dengan derive ulang dari key, sebelum dilaporkan.

## Cara 2 — Manual dengan kode

```bash
npm install ethers
node create-wallet.mjs
```

Outputnya: alamat wallet + private key (tampil sekali di terminal).
Langsung simpan private key ke password manager / keyring, lalu tutup
terminal. Jangan biarkan kuncinya tersimpan di file teks biasa.

Cek saldo alamat kapan saja:

```bash
node check-balance.mjs <alamat> [rpc-url]
# contoh (Sepolia):
node check-balance.mjs 0x0000000000000000000000000000000000000000
```

## File di repo ini

| File | Isi |
| --- | --- |
| `create-wallet.mjs` | Generate satu wallet EOA baru (ethers v6) |
| `check-balance.mjs` | Cek saldo native token sebuah alamat via RPC |
| `package.json` | Dependensi (`ethers`) + script `create` / `balance` |

## Verifikasi sebelum pakai

1. Alamat hasil generate **harus sama** saat di-derive ulang dari private
   key (`new Wallet(privateKey).address`).
2. Cek alamat di block explorer (mis. Sepolia Etherscan) — alamat baru
   pasti kosong / belum ada transaksi.
3. Kirim dana testnet dulu dalam jumlah kecil (faucet), pastikan masuk,
   baru pakai untuk misi.

## Aturan keamanan (penting)

1. **Private key / seed phrase TIDAK PERNAH** dibagikan, di-screenshot,
   dikirim di chat, atau di-commit ke git.
2. Wallet testnet **bukan** wallet utama. Jangan simpan dana besar di
   wallet yang dibuat untuk farming/testnet.
3. Simpan key di password manager / keyring OS, bukan file teks biasa.
4. Verifikasi alamat sebelum kirim dana: derive ulang dari key, lalu cek
   di block explorer.
5. Satu wallet satu keperluan. Jangan pakai ulang key testnet di mainnet
   dengan dana besar.

`.gitignore` di repo ini sudah menolak `*.key`, `.env`, dan `wallet*.json`
supaya kunci tidak sengaja ter-commit.

## RPC publik (untuk testnet)

- Ethereum Sepolia: `https://ethereum-sepolia-rpc.publicnode.com`
- BSC: `https://bsc-dataseed.bnbchain.org`
- Base Sepolia: `https://sepolia.base.org`
- Arbitrum Sepolia: `https://sepolia-rollup.arbitrum.io/rpc`
- GIWA Sepolia: `https://sepolia-rpc.giwa.io`

## Lisensi

MIT.
