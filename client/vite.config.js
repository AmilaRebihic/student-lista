import { defineConfig } from 'vite' 
import react from '@vitejs/plugin-react' 

//proxy - gör så att anrop till /api skickas vidare till vår express server på port 5000
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': 'http://localhost:5000'
    }
  }
})

