import CraneRenderer from './ReactCraneRenderer'
import App from './App.jsx'

const container = document.body
const root = CraneRenderer.createRoot(container)
root.render(<App />)
