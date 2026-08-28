import { useDispatch, useSelector } from 'react-redux'
import './App.css'
import { increment } from './store/reducer/counterReducer'

function App() {
  const counter=useSelector((state:any)=>state.counter.value)
  const dispatch=useDispatch()

  return (
    <>
      {/* <JobList></JobList> */}
      <div className='font-extrabold'>Hello master branch</div>
      <div>{counter}</div>
      <button onClick={()=>dispatch(increment())}>Increment</button>
    </>
  )
}

export default App
