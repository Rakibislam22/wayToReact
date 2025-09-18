import { use } from 'react';
import './App.css'
import Friend from './friend';
export default function Value({ fetchData }) {

    const Data = use(fetchData);
    return (
        <div className='border'>
            <h2>Task-3</h2>
            {
                Data.map(element => <Friend element={element} ></Friend>)
            }

        </div>
    )
}