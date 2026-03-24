# 🎲 Sorteador de Números

Aplicação web para sorteio de números aleatórios em intervalos customizáveis.

## 🔗 Acesso Online

**[Clique aqui para usar](https://dev-ademir.github.io/Sorteador/)**

## ⚡ Funcionalidades

- ✅ Definição de intervalo mínimo e máximo
- ✅ Validação de entradas (campos obrigatórios)
- ✅ Verificação lógica (mínimo &lt; máximo)
- ✅ Geração aleatória instantânea
- ✅ Feedback visual com emoji
- ✅ Design temático estilo terminal/matrix
- ✅ Interface responsiva

## 🛠️ Tecnologias

- HTML5 semântico
- CSS3 (flexbox, animações, design responsivo)
- JavaScript vanilla (ES6+)
- Git/GitHub para versionamento

## 🎯 Destaques Técnicos

```javascript
// Geração aleatória com fórmula precisa
Math.floor(Math.random() * (maximo - minimo + 1)) + minimo

// Validação completa de inputs
if (isNaN(minimo) || isNaN(maximo)) { ... }
if (minimo &gt;= maximo) { ... }
