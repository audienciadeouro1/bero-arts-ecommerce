# BERO ARTS E-commerce - Instruções para IA

## Servidor de desenvolvimento

### NUNCA trave no shell interativo ("interactive shell awaiting input")
- **Problema**: Comandos como `pnpm run dev` deixam o processo rodando e a CLI fica esperando input
- **Solução**: Execute o servidor em **background** ou como processo separado. NUNCA rode em foreground bloqueante.
- **Autonomia**: Prossiga imediatamente após iniciar. Não espere confirmação do usuário.

### Porta 3000 ocupada / localhost com erro
- **Problema**: Porta ocupada faz o servidor mudar para 3001, 3002... e localhost:3000 falha no navegador
- **Solução**: Use `pnpm run dev:clean` — libera a porta 3000 antes de iniciar
- Sempre que precisar iniciar o servidor, prefira `dev:clean`

### Comandos
```bash
# Recomendado: libera porta + inicia (sempre em background)
pnpm run dev:clean

# Alternativo
pnpm run dev
```

### Fluxo ao iniciar o servidor
1. Execute em background (não bloqueie o shell)
2. Aguarde ~6-8s para o Vite compilar
3. Verifique http://localhost:3000/ e prossiga
4. NÃO espere "tab to focus" ou input do usuário
