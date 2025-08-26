# ImageDisplay PowerBI Visual

Um visual customizado para Power BI que exibe imagens a partir de URLs de forma otimizada e responsiva.

![Power BI Visual](https://img.shields.io/badge/Power%20BI-Visual-yellow) ![TypeScript](https://img.shields.io/badge/TypeScript-4.9.3-blue) ![License](https://img.shields.io/badge/License-MIT-green)

## 📋 Sobre o Projeto

O **ImageDisplay PowerBI Visual** é um visual customizado desenvolvido para Microsoft Power BI que permite exibir imagens diretamente em dashboards e relatórios através de URLs. O visual foi otimizado para performance e oferece uma experiência de usuário fluida e responsiva.

### ✨ Características Principais

- 🖼️ **Exibição de Imagens**: Renderiza imagens a partir de URLs de forma otimizada
- 📱 **Design Responsivo**: Adapta-se automaticamente ao tamanho do container
- ⚡ **Alta Performance**: Implementado com cache de URLs e early-exit patterns
- 🎯 **Simples e Focado**: Interface limpa sem distrações
- 🔒 **Seguro**: Tratamento de erros para URLs inválidas

### 🎯 Para que Serve

Este visual é ideal para:
- Dashboards de produtos com imagens
- Relatórios de perfis de usuários
- Galerias de imagens em análises
- Visualização de logos e marcas
- Qualquer cenário onde você precise exibir imagens baseadas em dados

## 🚀 Como Funciona

O visual recebe uma coluna contendo URLs de imagens e renderiza a primeira imagem da lista de forma otimizada:

1. **Entrada**: Uma coluna com URLs de imagens
2. **Processamento**: Validação e cache da URL
3. **Renderização**: Exibição responsiva da imagem
4. **Erro**: Tratamento automático de URLs inválidas

## 📦 Download e Instalação

### Download Direto

Baixe o arquivo compilado pronto para uso:

📁 **[Download ImageDisplayVisual.pbiviz](./dist/ImageDisplayVisual.pbiviz)**

### Instalação no Power BI

1. Baixe o arquivo `.pbiviz` da pasta `/dist`
2. No Power BI Desktop, vá em **Visualizações**
3. Clique nos **três pontos** e selecione **Importar visual de um arquivo**
4. Selecione o arquivo `ImageDisplayVisual.pbiviz`
5. O visual aparecerá no painel de visualizações

## 🛠️ Desenvolvimento Local

### Pré-requisitos

- Node.js (versão 18 ou superior)
- Power BI Visual Tools 5.3.1 ou superior
- TypeScript

### Configuração do Ambiente

```bash
# Clone o repositório
git clone https://github.com/Alelourenco/ImageDisplay-PowerBI.git
cd ImageDisplay-PowerBI

# Instale as dependências
npm install

# Instale o Power BI Visual Tools globalmente (se necessário)
npm install -g powerbi-visuals-tools
```

### Comandos Disponíveis

```bash
# Inicia o servidor de desenvolvimento
npm run start

# Compila o visual para produção
npm run package

# Executa o linter
npm run lint
```

### Compilação

Para gerar o arquivo `.pbiviz` de produção:

```bash
npm run package
```

O arquivo compilado será gerado na pasta `dist/`.

## 💡 Como Usar

### 1. Preparação dos Dados
Certifique-se de ter uma coluna com URLs válidas de imagens:
```
https://example.com/image1.jpg
https://example.com/image2.png
https://example.com/image3.gif
```

### 2. Configuração no Power BI
1. Adicione o visual ao seu relatório
2. Arraste a coluna de URLs para o campo **"Image URL"**
3. A primeira imagem da lista será exibida automaticamente

### 3. Personalização
- O visual se adapta automaticamente ao tamanho do container
- Suporta formatos: JPG, PNG, GIF, SVG, WebP
- Tratamento automático de erros para URLs inválidas

## 🏗️ Arquitetura Técnica

### Estrutura do Projeto
```
src/
├── visual.ts          # Lógica principal do visual
├── settings.ts        # Configurações de formatação
└── style/
    └── visual.less     # Estilos CSS

capabilities.json       # Definição de capacidades do visual
pbiviz.json            # Metadados do visual
tsconfig.json          # Configuração TypeScript
```

### Otimizações Implementadas

- **Cache de URLs**: Evita re-renderização desnecessária
- **Early Exit Pattern**: Saída rápida quando não há dados
- **CSS Inline**: Melhor performance de estilização
- **Tratamento de Erros**: URLs inválidas são tratadas graciosamente

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 👨‍💻 Autor

**Alexandre Lourenço**
- LinkedIn: [alexandre-lourencodatasciencie](https://www.linkedin.com/in/alexandre-lourencodatasciencie/)
- GitHub: [@Alelourenco](https://github.com/Alelourenco)

## 📊 Suporte

Se você encontrar algum problema ou tiver sugestões, por favor:
- Abra uma [issue](https://github.com/Alelourenco/ImageDisplay-PowerBI/issues)
- Entre em contato via [LinkedIn](https://www.linkedin.com/in/alexandre-lourencodatasciencie/)

---

⭐ **Se este projeto foi útil para você, deixe uma estrela no repositório!**
