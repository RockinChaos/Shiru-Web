<p align="center">
    <a href="https://github.com/RockinChaos/Shiru">
       <img src="../public/images/logo_filled.svg" width="200" alt="Shiru">
    </a>
</p>

<p align="center">The official landing site for <a href="https://github.com/RockinChaos/Shiru">Shiru</a></p>

<p align="center">
  <a href="https://github.com/RockinChaos/Shiru-Web/actions"><img alt="Deploy Status" src="https://img.shields.io/github/actions/workflow/status/RockinChaos/shiru-web/deploy.yml?branch=main&style=flat-square"></a>
  <a href="../LICENSE"><img alt="License" src="https://img.shields.io/github/license/RockinChaos/Shiru-Web?style=flat-square"></a>
</p>

## 📃 About

This is the source for [shiru.app](https://shiru.app), built with Svelte 5 + Vite and deployed to GitHub Pages. A static landing page linking to Shiru's downloads and docs, no app functionality lives here.

## 🚀 Getting Started

### Requirements

- PNPM (or any package manager)
- NodeJS 24.15.0

### Install Dependencies

```bash
pnpm install --frozen-lockfile
```

### Run the Dev Server

Starts a local dev server with hot reload at `http://localhost:5173`.

```bash
npm run dev
```

### Build for Production

Outputs the static site to the dist folder.

```bash
npm run build
```

### Preview the Production Build

Builds and serves the contents of the dist folder locally at `http://localhost:4173`, as it would be deployed.

```bash
npm run preview
```

## 📜 License

This project follows the [MIT License](../LICENSE).