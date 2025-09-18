
import { Suspense } from 'react';
import './App.css'
import RunCounter from './runs'
import Value from './suspe';

const data = async () => {
  const loadData = await fetch('https://jsonplaceholder.typicode.com/users');
  return loadData.json();
}



function App() {
  const fetchData = data();
  return (

    <>
      <h1>Hi welcome to react</h1>
      <RunCounter></RunCounter>
      
      <Suspense fallback={<h2>Loading......</h2>}>
        <Value fetchData = {fetchData}></Value>
      </Suspense>

    </>
  )
}

export default App
