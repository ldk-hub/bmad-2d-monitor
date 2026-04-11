import OfficeMap from './features/office/OfficeMap'
import { MonitorPanel } from './components/MonitorPanel'

function App() {
  return (
    <div className="flex w-full h-screen bg-slate-900 overflow-hidden font-sans">
      <div className="flex-1 flex flex-col items-center justify-center relative">
         <div className="absolute top-6 left-6 z-10 pointer-events-none">
            <h1 className="text-3xl font-bold text-white tracking-widest drop-shadow-md">AI<span className="font-light">MONITOR</span></h1>
            <p className="text-emerald-400 text-sm mt-1 tracking-wider">AI Agent Monitoring System</p>
         </div>
         <OfficeMap />
      </div>
      <MonitorPanel />
    </div>
  )
}

export default App
