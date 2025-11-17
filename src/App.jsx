import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import '../src/index.scss'
import { HomeBanner } from './Homepage/HomeBanner';
import { PaymentsSection } from './Homepage/PaymentsSection';
import { PayoutSection } from './Homepage/PayoutSection';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <HomeBanner />
      <PaymentsSection />
      <PayoutSection />
    </>
  )
}

export default App
