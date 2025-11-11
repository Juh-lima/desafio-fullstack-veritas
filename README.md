# desafio-fullstack-veritas

Mini Kanban (React + Go) — entrega para o desafio técnico da Veritas.

## Estrutura
- backend: código em Go 
- frontend: React + Vite 
- docs: draw.io

## Rodando localmente

### Backend
1. Vá para `backend/`
2. Rode `go run .`
3. Backend vai iniciar em `http://localhost:8080`

### Frontend
1. Vá para `frontend/`
2. Rode `npm install`
3. Rode `npm run dev`
4. Abra o endereço que o Vite mostrar (por padrão `http://localhost:5173`)

## Decisões técnicas
- Backend: Go com armazenamento em memória (fácil de entender). CORS liberado para desenvolvimento.
- Frontend: React com Vite para velocidade. Comunicação via fetch para `/tasks`.
- Status usados: `todo`, `doing`, `done` (mapeados para A Fazer / Em Progresso / Concluídas).

## Limitações e melhorias futuras
- Persistência: atualmente memória apenas — seria simples salvar em JSON.
- Testes e Docker não incluídos (podem ser adicionados).
- UI: design Material-ish pastel; pode melhorar com drag-and-drop e responsividade fina.
# desafio-fullstack-veritas
