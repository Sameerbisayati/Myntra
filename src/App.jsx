import Header from './components/Header' 
import './App.css'
import Footer from './components/Footer'
import HomeItem from './components/HomeItem' 
import { Outlet } from 'react-router-dom'
import FetchingItem from './components/FetchingItem'
import { useSelector } from 'react-redux'
import LoadingSpinner from './components/LoadingSpinner'
function App() {
let fetchingStatus=useSelector((store)=>store.fetching)


  return (
    
    <>
  <Header/>
<FetchingItem/>
  {fetchingStatus.currentlyFetching?<LoadingSpinner/>:<Outlet/>}
    <Footer/>
  
</>
)
}
export default App
