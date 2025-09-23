import { Suspense, useState } from 'react'
import './App.css'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import AvailablePlayers from './components/AvailablePlayers/AvailablePlayers'
import Nav from './components/Nav/Nav'
import SelectedPlayers from './components/SelectedPlayers/SelectedPlayers'
import Banner from './components/Banner/Banner'
import Newsletter from './components/Newletter/Newsletter'
import Footer from './components/Footer/Footer'

const playersPromise = fetch('/players.json').then(res => res.json())

function App() {
  const [toggle, setToggle] = useState(true)
  const [availAbleBalance, setAvailAbleBalance] = useState(60000000);
  const [purchasedPlayers, setPurchasedPlayers] = useState([]);

  const removePlayer = (p) => {
    const filterData = purchasedPlayers.filter(plyr => plyr.player_name !== p.player_name);
    setPurchasedPlayers(filterData);
    setAvailAbleBalance(availAbleBalance + parseInt(p.price.split('৳').join('').split(',').join('')))
  }
  

  return (
    <>
      <Nav availAbleBalance={availAbleBalance}></Nav>
      <Banner></Banner>
      <div className='flex justify-between items-center max-w-[1250px] mx-auto mt-20'>
        <h3 className='text-2xl font-bold'>{toggle === true ? "Available Players" : `Selected Players (${purchasedPlayers.length}/7)`}</h3>
        <div>
          <button onClick={()=>setToggle(true)} className={`btn ${toggle === true ? 'bg-[#E7FE29]' : ""} rounded-l-[12px] py-2 px-7`}>Available</button>
          <button onClick={()=>setToggle(false)} className={`btn ${toggle === false ? 'bg-[#E7FE29]': ""} rounded-r-[12px] py-2 px-5`}>Selected <span>({purchasedPlayers.length})</span></button>
        </div>
      </div>
      {
        toggle === true ? <Suspense fallback={<span className="loading loading-dots loading-lg"></span>}>
        <AvailablePlayers availAbleBalance={availAbleBalance} setAvailAbleBalance={setAvailAbleBalance} playersPromise={playersPromise} purchasedPlayers={purchasedPlayers} setPurchasedPlayers={setPurchasedPlayers}></AvailablePlayers>
      </Suspense> : <SelectedPlayers removePlayer={removePlayer} purchasedPlayers={purchasedPlayers}></SelectedPlayers>
      }

      
      <Footer></Footer>
      
      <ToastContainer/>
    </>
  )
}

export default App
